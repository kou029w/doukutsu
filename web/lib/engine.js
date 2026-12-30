import init, {
  pull_audio_samples,
  register_data_file,
  start_doukutsu,
} from "../../build/work/pkg/doukutsu_rs.js";
import wasmUrl from "../../build/work/pkg/doukutsu_rs_bg.wasm";

export const initEngine = () => init({ module_or_path: wasmUrl });

/** @param {[path: string, bytes: Uint8Array][]} files dataフォルダーからの相対パスと中身 */
export function startEngine(files) {
  for (const [path, bytes] of files) register_data_file("/" + path, bytes);
  start_doukutsu();
  window.onbeforeunload = (event) => event.preventDefault(); // 誤操作でゲームを閉じない

  startAudio();
  // 自動再生の制限で止まっていれば、最初の操作で鳴らす。タッチはpointerupで許可される。
  for (const type of ["pointerdown", "pointerup", "keydown"])
    window.addEventListener(type, startAudio, { capture: true });

  const canvas = document.querySelector("#game-container canvas");
  const focus = () => canvas.focus({ preventScroll: true });
  canvas.tabIndex = 0;
  canvas.addEventListener("pointerdown", focus);
  focus();
  return canvas;
}

let context, node; // nodeは、再生中に破棄されないよう参照を持っておく

function startAudio() {
  if (!context) {
    context = new AudioContext({ sampleRate: 44100 });
    // 音はメインスレッドのwasmが合成するため、AudioWorkletからは直接呼べない。
    node = context.createScriptProcessor(2048, 0, 2);
    node.onaudioprocess = ({ outputBuffer }) =>
      pull_audio_samples(
        outputBuffer.getChannelData(0),
        outputBuffer.getChannelData(1),
      );
    node.connect(context.destination);
  }
  context.resume();
}
