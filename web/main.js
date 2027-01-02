import "./style.css";
import { connectController } from "./lib/controller.js";
import { initEngine, startEngine } from "./lib/engine.js";
import { loadGameData } from "./lib/game-data.js";
import { connectGamepad } from "./lib/gamepad.js";
import { createKeySender } from "./lib/keys.js";
import { japanese } from "./i18n.js";

const status = document.getElementById("status");

try {
  const [files] = await Promise.all([loadGameData(), initEngine()]);
  const canvas = startEngine(files);
  const sendKeys = createKeySender(canvas);
  connectController(document.getElementById("controller"), sendKeys);
  connectGamepad(sendKeys);
  status.textContent = "";
} catch (error) {
  console.error(error);
  const message = japanese ? "起動できませんでした" : "Failed to start";
  status.textContent = `${message}: ${error.message}`;
}
