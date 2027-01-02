// 番号はGamepad APIの標準配置。Android版Chromeは、標準配置と判定しない機種もこの順に並べる。
const buttonKeys = {
  0: "KeyZ", // A: ジャンプ
  2: "KeyX", // X: ショット
  3: "KeyQ", // Y: もちもの
  4: "KeyA", // LB: 前の武器
  5: "KeyS", // RB: 次の武器
  8: "KeyW", // View: マップ
  9: "Escape", // Menu: メニュー
  12: "ArrowUp",
  13: "ArrowDown",
  14: "ArrowLeft",
  15: "ArrowRight",
};
const stickThreshold = 0.5;

function keysOf({ buttons, axes: [x = 0, y = 0] }) {
  const keys = Object.keys(buttonKeys)
    .filter((index) => buttons[index]?.pressed)
    .map((index) => buttonKeys[index]);
  if (x < -stickThreshold) keys.push("ArrowLeft");
  if (x > stickThreshold) keys.push("ArrowRight");
  if (y < -stickThreshold) keys.push("ArrowUp");
  if (y > stickThreshold) keys.push("ArrowDown");
  return keys;
}

/** ゲームパッドの入力を毎フレーム調べ、キー入力としてsendKeysに渡す。 */
export function connectGamepad(sendKeys) {
  // 接続が切れたゲームパッドはnullになり、押していたキーも離れる。
  const poll = () => {
    const gamepads = navigator.getGamepads().filter(Boolean);
    sendKeys("gamepad", gamepads.flatMap(keysOf));
    requestAnimationFrame(poll);
  };
  poll();

  // 隠れている間はpollが止まるので、押したままにならないよう離しておく。
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) sendKeys("gamepad", []);
  });
}
