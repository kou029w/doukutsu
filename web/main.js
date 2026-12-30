import "./style.css";
import { connectController } from "./controller.js";
import { initEngine, startEngine } from "./engine.js";
import { loadGameData } from "./game-data.js";
import { japanese } from "./i18n.js";

const status = document.getElementById("status");

try {
  const [files] = await Promise.all([loadGameData(), initEngine()]);
  const canvas = startEngine(files);
  connectController(document.getElementById("controller"), canvas);
  status.textContent = "";
} catch (error) {
  console.error(error);
  const message = japanese ? "起動できませんでした" : "Failed to start";
  status.textContent = `${message}: ${error.message}`;
}
