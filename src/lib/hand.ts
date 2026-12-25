// 把房間裡的東西拿到眼前（合成器、素描本）：點 opener 拿起來，點旁邊、按 Esc 或走出房間就放回去

interface Hand {
  main: HTMLElement;
  /** 房間裡的按鈕 */
  opener: HTMLButtonElement;
  /** 蓋住整個畫面的那一層，東西放在裡面 */
  panel: HTMLElement;
  /** 拿著時加在 main 上的 class，房間裡那一份看它藏起來 */
  flag: string;
  /** 拿起來時先聚焦的按鈕 */
  first: HTMLElement;
}

export function hand({ main, opener, panel, flag, first }: Hand) {
  function hold(on: boolean) {
    panel.hidden = !on;
    main.classList.toggle(flag, on);
    opener.ariaExpanded = String(on);
  }
  function putBack() {
    hold(false);
    opener.focus({ preventScroll: true });
  }
  opener.addEventListener('click', () => {
    hold(true);
    first.focus({ preventScroll: true });
  });
  panel.addEventListener('click', ({ target }) => target === panel && putBack());
  panel.addEventListener('keydown', ({ key }) => key === 'Escape' && putBack());
  panel.addEventListener('focusout', ({ relatedTarget }) => {
    const next = relatedTarget as Element | null;
    // 點到沒有按鈕的地方，焦點會跑到外層的 main，那不算離開
    if (next && !panel.contains(next) && !next.contains(panel) && next.id !== 'mute') hold(false);
  });
  main.addEventListener('leave', () => hold(false));
  return putBack;
}
