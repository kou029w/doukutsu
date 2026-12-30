import zipUrl from "../build/work/dou_1006.zip";
import { readZip } from "./zip.js";

/** エンジンに渡すファイルを、dataフォルダーからの相対パスと中身の組で返す。 */
export async function loadGameData() {
  const response = await fetch(zipUrl);
  if (!response.ok)
    throw new Error(`ゲームデータを取得できません (HTTP ${response.status})`);

  const entries = readZip(await response.arrayBuffer()).filter(({ path }) =>
    /^doukutsu\/(data\/|Doukutsu\.exe$)/.test(path),
  );
  return Promise.all(
    entries.map(async ({ path, read }) => [
      path.replace(/^doukutsu\/(data\/)?/, ""),
      await read(),
    ]),
  );
}
