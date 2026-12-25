// 塗鴉小人：每秒重畫 12 次的火柴人，線會抖，像畫在作業本上（SPEC 3.10）。畫法照 docs/room-prototype.html
type Point = [x: number, y: number];
type Limb = [joint: Point, end: Point];

const FLOOR = 826; // 腳踩的高度，房間的座標

/** group 裡要有一個 <path> 給他畫；calm 是「減少動態效果」 */
export function doodle(group: SVGGElement, calm: MediaQueryList) {
  const path = group.querySelector('path')!;
  let x = 800;
  let target = 800;
  let facing = 1; // 1 向右，-1 向左
  let time = 0;
  let still = 0; // 停了幾格
  let jump = 0; // 還要跳幾格
  let watched = false;
  let greeting = 0; // 還要跟別人揮手幾格

  const shake = (n: number) => (n + (Math.random() - 0.5) * 3.2).toFixed(1);
  const at = ([px, py]: Point) => `${shake(px)} ${shake(py)}`;
  const line = (...points: Point[]) => `M${points.map(at).join('L')}`;

  function draw() {
    const running = Math.abs(target - x) > 4;
    const sitting = !running && still > 70; // 太久沒理他
    const step = Math.sin(time * 1.35);
    const lean = running ? 7 * facing : 0;
    const hip = sitting ? -26 : -40;
    const neck = hip - 30;

    let lift = 0;
    if (jump > 0) lift = Math.sin((jump / 8) * Math.PI) * 46;
    else if (running) lift = Math.abs(Math.cos(time * 1.35)) * 7;

    let legs: Limb[] = [[[-7, -20], [-10, 0]], [[7, -20], [10, 0]]];
    if (sitting) legs = [[[24 * facing, -14], [38 * facing, 0]], [[16 * facing, -10], [32 * facing, 0]]];
    else if (running) {
      legs = [
        [[step * 17, -20], [step * 25 - 6 * facing, step > 0 ? -8 : -2]],
        [[-step * 17, -20], [-step * 25 - 6 * facing, step < 0 ? -8 : -2]],
      ];
    }

    let arms: Limb[] = [[[-13, hip - 14], [-15, hip + 3]], [[13, hip - 14], [15, hip + 3]]];
    if (running) {
      arms = [
        [[-step * 15, hip - 14], [-step * 22 + 8 * facing, hip - 22]],
        [[step * 15, hip - 14], [step * 22 + 8 * facing, hip - 22]],
      ];
    } else if ((watched && !sitting) || jump || greeting) {
      const wave = Math.sin(time * 0.9) * 9;
      arms = [[[-14, hip - 16], [-17, hip - 2]], [[17, hip - 40], [20 + wave, hip - 62]]];
    }

    const headX = lean * 1.4;
    const headY = neck - 18;
    const head = Array.from({ length: 9 }, (_, i): Point => {
      const angle = (i / 8) * Math.PI * 2;
      return [headX + Math.cos(angle) * 17, headY + Math.sin(angle) * 17];
    });
    const eye = (side: number) => `M${(headX + side * facing).toFixed(1)} ${(headY - 3).toFixed(1)}v2.5`;

    path.setAttribute(
      'd',
      [
        line(...head),
        line([lean, neck], [0, hip]),
        ...legs.map(([knee, foot]) => line([0, hip], knee, foot)),
        ...arms.map(([elbow, hand]) => line([lean, neck + 5], elbow, hand)),
        eye(1),
        eye(9),
      ].join(''),
    );
    group.setAttribute('transform', `translate(${x.toFixed(1)} ${(FLOOR - lift).toFixed(1)})`);
  }

  function tick() {
    if (calm.matches) return;
    time++;
    const way = target - x;
    if (Math.abs(way) > 4) {
      facing = Math.sign(way);
      x += facing * Math.min(Math.abs(way), 34);
      still = 0;
    } else still++;
    if (jump) jump--;
    if (greeting) greeting--;
    draw();
  }

  group.addEventListener('pointerenter', () => (still = 0)); // 坐著的話站起來
  group.addEventListener('click', () => {
    if (calm.matches) return;
    jump = 8;
    still = 0;
  });
  draw();
  setInterval(tick, 1000 / 12);

  /** 直接站到那裡 */
  function stand(place: number) {
    x = target = place;
    draw();
  }
  return {
    stand,
    /** 跑過去揮手；不填就是沒人在看，留在原地 */
    look(place?: number) {
      watched = place !== undefined;
      if (place === undefined) return;
      target = place;
      if (calm.matches) stand(place);
    },
    /** 他在哪裡，或正要跑去哪裡 */
    place: () => target,
    /** 有人來打招呼，轉過去揮手 */
    greet(from: number) {
      facing = Math.sign(from - x) || 1;
      greeting = 30;
      still = 0;
    },
    /** 從右邊跑進房間 */
    enter() {
      if (calm.matches) return;
      x = 1660;
      target = 800;
    },
  };
}
