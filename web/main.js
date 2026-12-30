import "./style.css";
import { initEngine, startEngine } from "./engine.js";
import { loadGameData } from "./game-data.js";

const status = document.getElementById("status");

try {
  const [files] = await Promise.all([loadGameData(), initEngine()]);
  startEngine(files);
  status.textContent = "";
} catch (error) {
  console.error(error);
  status.textContent = `起動できませんでした: ${error.message}`;
}
