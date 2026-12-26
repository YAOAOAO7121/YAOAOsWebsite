// 合成器的 17 個音，由低到高：Do 到高音 Mi，有黑鍵。和 objects/music.astro 畫的十個白鍵、七個黑鍵一樣
const names = ['Do', '升 Do', 'Re', '升 Re', 'Mi', 'Fa', '升 Fa', 'Sol', '升 Sol', 'La', '升 La', 'Si'];

export const notes = Array.from({ length: 17 }, (_, i) => {
  const name = names[i % 12];
  const high = i >= 12;
  return {
    name: high ? `高音${name}` : name,
    nameEn: (high ? 'high ' : '') + (name.startsWith('升') ? `${name.slice(2)} sharp` : name),
    black: name.startsWith('升'),
    pitch: 523.25 * 2 ** (i / 12),
  };
});
