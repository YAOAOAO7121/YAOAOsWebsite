// 螺絲起子（SPEC 3.5）：點一下轉一點，第三下突然反轉、卡住；再點只會抖，第三下才鬆開。
// 圖案在 components/room/toys/Screwdriver.astro

import type { ToyText } from '../i18n/ui';

/** toy 是 Toy.astro 的 <g>；words 是這一頁語言的字；calm 是「減少動態效果」 */
export function screwdriver(toy: SVGGElement, words: ToyText, calm: MediaQueryList) {
  const button = toy.querySelector('button')!;
  const driver = toy.querySelector('.driver')!;
  const groove = toy.querySelector('.groove')!;
  const place = (x: number, turn = 0) => `translateX(${x}px) rotate(${turn}deg)`;

  // 停下來的樣子：轉兩下越鎖越深，第三下卡在歪的地方，再點越來越歪
  const rests = [place(0), place(7), place(14), place(-9, 8), place(-9, 12), place(-9, 16)];
  const STUCK = 3;
  let step = 0;
  let playing: Animation[] = [];

  /** 一格一格走過 frames */
  function move(frames: string[], duration: number) {
    const cels = frames.map((transform) => ({ transform, easing: 'steps(1)' }));
    playing.push(driver.animate(cels, duration));
  }
  /** 握把轉幾圈，負的是反轉。溝的間隔是 9，走完剛好接回去 */
  function spin(turns: number) {
    const end = { transform: `translateY(${turns < 0 ? 9 : -9}px)` };
    playing.push(groove.animate([{ transform: 'none' }, end], { duration: 160, iterations: Math.abs(turns), easing: 'steps(3)' }));
  }

  button.addEventListener('click', () => {
    const from = rests[step];
    step = (step + 1) % rests.length;
    const to = rests[step];
    playing.forEach((animation) => animation.cancel());
    playing = [];
    driver.setAttribute('style', `transform: ${to}`);
    button.ariaLabel = step < STUCK ? words.screwdriver : words.stuck;
    if (calm.matches) return;

    if (step === 0) {
      spin(-2); // 啵一聲鬆開，衝過頭再彈回來
      move([from, place(-20, 6), place(-20, -4), place(5, 3), place(-4, -2), to], 420);
    } else if (step < STUCK) {
      spin(2);
      const x = 7 * step;
      move([from, place(x - 5), place(x - 2, -1), place(x + 1, 1), to], 320);
    } else if (step === STUCK) {
      spin(-5);
      move([from, place(18), place(21), place(21), place(-14, 3), place(-16, 10), place(-6, 5), place(-12, 11), place(-7, 6), place(-11, 10), to], 900);
    } else {
      const lean = 4 * step - 4; // 卡住：用力抖，轉不動
      move([from, place(-6, lean - 6), place(-12, lean + 4), place(-6, lean - 3), place(-12, lean + 4), place(-7, lean - 2), place(-11, lean + 2), to], 480);
    }
  });
}
