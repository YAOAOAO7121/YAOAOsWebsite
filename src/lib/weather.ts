// 窗戶（SPEC 3.5）：點一下切換下雨和晴朗的夜晚，鐘樓顯示台灣現在的時間。
// 圖在 components/room/Window.astro，按鈕和時間標籤在 toys/Weather.astro。不記住，每次進來都在下雨

import type { ToyText } from '../i18n/ui';

/** toy 是 Toy.astro 的 <g>；words 是這一頁語言的字 */
export function weather(room: SVGSVGElement, toy: SVGGElement, words: ToyText) {
  const outside = room.querySelector('.outside')!;
  const button = toy.querySelector('button')!;
  const text = toy.querySelector('text')!;
  const hour = outside.querySelector('.hour')!;
  const minute = outside.querySelector('.minute')!;

  function show() {
    const now = new Date(Date.now() + 8 * 3600_000); // 台灣沒有日光節約時間，一直是 UTC+8
    const [h, m] = [now.getUTCHours(), now.getUTCMinutes()];
    const time = `${h}:${String(m).padStart(2, '0')}`;
    hour.setAttribute('transform', `rotate(${(h % 12) * 30 + m / 2})`);
    minute.setAttribute('transform', `rotate(${m * 6})`);
    text.textContent = words.taiwan(time);
    button.ariaLabel = words.outside(outside.classList.contains('clear'), time);
  }
  button.addEventListener('click', () => {
    outside.classList.toggle('clear');
    show();
  });
  show();
  setInterval(show, 5000);
}
