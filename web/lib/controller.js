/** 押されているボタンのキーを、sendKeysに渡す。ボタンのキーはdata-keysに空白区切りで書く。 */
export function connectController(controller, sendKeys) {
  const pointers = new Map(); // pointerId → 押しているボタン

  function update() {
    const buttons = new Set(pointers.values());
    sendKeys(
      "controller",
      [...buttons].flatMap((button) => button?.dataset.keys.split(" ") ?? []),
    );
    for (const button of controller.querySelectorAll("[data-keys]"))
      button.classList.toggle("pressed", buttons.has(button));
  }

  // 指を滑らせて別のボタンに移れるよう、指の下にあるボタンを毎回調べる。
  function press(event) {
    pointers.set(
      event.pointerId,
      document
        .elementFromPoint(event.clientX, event.clientY)
        ?.closest("[data-keys]"),
    );
    update();
  }
  function release(event) {
    pointers.delete(event.pointerId);
    update();
  }

  controller.addEventListener("pointerdown", (event) => {
    event.preventDefault(); // canvasからフォーカスを奪わない
    press(event);
  });
  controller.addEventListener("pointermove", (event) => {
    if (pointers.has(event.pointerId)) press(event);
  });
  controller.addEventListener("pointerup", release);
  controller.addEventListener("pointercancel", release);
  controller.addEventListener("contextmenu", (event) => event.preventDefault());
}
