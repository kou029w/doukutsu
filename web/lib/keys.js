/**
 * キー入力をtargetに送る関数を返す。
 * 入力元(画面のボタンなど)ごとに、押されているキーをまとめて渡す。同じキーは、全部の入力元が離した時に離す。
 */
export function createKeySender(target) {
  const sources = new Map(); // 入力元の名前 → 押されているキー
  let pressed = new Set();

  const send = (type, code) =>
    target.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true }));

  return (source, codes) => {
    sources.set(source, codes);
    const next = new Set([...sources.values()].flat());
    for (const code of pressed) if (!next.has(code)) send("keyup", code);
    for (const code of next) if (!pressed.has(code)) send("keydown", code);
    pressed = next;
  };
}
