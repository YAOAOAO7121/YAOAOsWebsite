// 聲音（SPEC 3.5）：網站自己不會出聲，按了會發聲的東西才有。靜音鈕在頁首（pages/index.astro）
const KEY = 'yao-muted';
let muted = false;
try {
  muted = localStorage.getItem(KEY) !== null;
} catch {
  // 瀏覽器不給存也沒關係，只是下次不記得
}

export const isMuted = () => muted;

export function setMuted(value: boolean) {
  muted = value;
  try {
    if (value) localStorage.setItem(KEY, '1');
    else localStorage.removeItem(KEY);
  } catch {
    // 同上
  }
}

let context: AudioContext | undefined;

/** iPhone 要等手指放開才准出聲，所以放開時再叫一次，按下時排好的音就會響 */
export const unlock = () => context?.resume();

/** 老電玩的嘟一聲：方波，音量也是一格一格變小 */
export function beep(pitch: number) {
  if (muted) return;
  context ??= new AudioContext();
  context.resume();
  const now = context.currentTime;
  const volume = new GainNode(context);
  [0.09, 0.07, 0.05, 0.03, 0.015, 0].forEach((level, i) => volume.gain.setValueAtTime(level, now + i * 0.05));
  const wave = new OscillatorNode(context, { type: 'square', frequency: pitch });
  wave.connect(volume).connect(context.destination);
  wave.start(now);
  wave.stop(now + 0.26);
}
