import "./style.css";
import { connectController } from "./controller.js";
import { initEngine, startEngine } from "./engine.js";
import { loadGameData } from "./game-data.js";

const status = document.getElementById("status");
const japanese = navigator.language.startsWith("ja");

if (!japanese) {
  document.documentElement.lang = "en";
  for (const element of document.querySelectorAll("[data-en]"))
    element.textContent = element.dataset.en;
}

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
