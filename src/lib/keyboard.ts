// 小鍵盤（SPEC 3.5）：「音樂」的合成器，用滑鼠或鍵盤直接彈；手機上先點一下，拿到眼前再彈。
// 按鈕在 components/room/toys/Keyboard.astro，拿在手上的在 KeyboardInHand.astro，圖在 objects/music.astro
import { notes } from './notes';
import { beep, isMuted, unlock } from './sound';

/** 白鍵和黑鍵是分開畫的，照音高排成一排 */
function inOrder<T>(whites: Iterable<T>, blacks: Iterable<T>): T[] {
  const [white, black] = [[...whites], [...blacks]];
  return notes.map((note) => (note.black ? black : white).shift()!);
}

/** 一排琴鍵只佔一個 Tab，用左右鍵移動 */
function rove(buttons: HTMLButtonElement[]) {
  buttons.forEach((button, i) => {
    button.tabIndex = i ? -1 : 0;
    button.addEventListener('focus', () => buttons.forEach((other) => (other.tabIndex = other === button ? 0 : -1)));
    button.addEventListener('keydown', (event) => {
      const next = buttons[i + ({ ArrowLeft: -1, ArrowRight: 1 }[event.key] ?? NaN)];
      if (!next) return;
      event.preventDefault();
      next.focus();
    });
  });
}

/** calm 是「減少動態效果」 */
export function keyboard(main: HTMLElement, calm: MediaQueryList) {
  const toy = (id: string) => main.querySelectorAll<HTMLButtonElement>(`[data-toy="${id}"] button`);
  const wall = inOrder(toy('key'), toy('sharp'));
  const synths = [...main.querySelectorAll('[data-thing="music"]')].map((thing) => ({
    keys: inOrder(thing.querySelectorAll('.key'), thing.querySelectorAll('.sharp')),
    cone: thing.querySelector('.cone')!,
    ring: thing.querySelector('.ring')!,
  })); // 關燈和開燈的各一份
  const pick = main.querySelector<HTMLButtonElement>('[data-toy="pick"] button')!;
  const hand = main.querySelector<HTMLElement>('.hand')!;
  const keys = [...hand.querySelectorAll('button')];
  const timers: number[] = [];

  /** 音箱震一下，震出一個圈 */
  function thump() {
    if (calm.matches || isMuted()) return;
    for (const { cone, ring } of synths) {
      cone.animate([{ transform: 'scale(1.14)' }, { transform: 'none' }], { duration: 240, easing: 'steps(3)' });
      const wave = [{ opacity: 1, transform: 'scale(0.55)' }, { opacity: 0, transform: 'scale(1.15)' }];
      ring.animate(wave, { duration: 480, easing: 'steps(6)' });
    }
  }
  function press(i: number) {
    beep(notes[i].pitch);
    thump();
    const down = [keys[i], ...synths.map((synth) => synth.keys[i])];
    down.forEach((key) => key.classList.add('down'));
    clearTimeout(timers[i]);
    timers[i] = window.setTimeout(() => down.forEach((key) => key.classList.remove('down')), 150);
  }

  /** 按下就響，不等放開。房間裡的用手指按要等放開，才分得出是不是在滑動房間 */
  function listen(button: HTMLButtonElement, i: number, onWall: boolean) {
    let played = false;
    button.addEventListener('pointerdown', (event) => {
      played = event.button === 0 && !(onWall && event.pointerType === 'touch');
      if (played) press(i);
    });
    button.addEventListener('click', (event) => {
      if (!played || event.detail === 0) press(i); // detail 是 0：用鍵盤按的
      unlock();
    });
  }
  wall.forEach((button, i) => listen(button, i, true));
  keys.forEach((key, i) => listen(key, i, false));
  rove(wall);
  rove(keys);

  function hold(on: boolean) {
    hand.hidden = !on;
    main.classList.toggle('holding', on);
    pick.ariaExpanded = String(on);
  }
  function putBack() {
    hold(false);
    pick.focus({ preventScroll: true });
  }
  pick.addEventListener('click', () => {
    hold(true);
    keys[0].focus({ preventScroll: true });
  });
  hand.addEventListener('click', ({ target }) => target === hand && putBack()); // 點旁邊就放回去
  hand.addEventListener('keydown', ({ key }) => key === 'Escape' && putBack());
  hand.addEventListener('focusout', ({ relatedTarget }) => {
    const next = relatedTarget as Element | null;
    if (next && !hand.contains(next) && next.id !== 'mute') hold(false);
  });
  main.addEventListener('leave', () => hold(false)); // 走出房間
}
