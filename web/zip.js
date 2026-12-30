async function inflate(bytes) {
  const stream = new Blob([bytes])
    .stream()
    .pipeThrough(new DecompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/** zipの目次(central directory)を読み、各ファイルのパスと、中身を取り出す関数を返す。 */
export function readZip(buffer) {
  const view = new DataView(buffer);
  const u16 = (offset) => view.getUint16(offset, true);
  const u32 = (offset) => view.getUint32(offset, true);

  let end = buffer.byteLength - 22;
  while (u32(end) !== 0x06054b50) end--;

  const entries = [];
  let pos = u32(end + 16);
  for (let left = u16(end + 10); left > 0; left--) {
    const method = u16(pos + 10); // 0: 無圧縮、8: deflate
    const size = u32(pos + 20);
    const nameLength = u16(pos + 28);
    const local = u32(pos + 42);
    const path = new TextDecoder().decode(
      new Uint8Array(buffer, pos + 46, nameLength),
    );
    pos += 46 + nameLength + u16(pos + 30) + u16(pos + 32);
    if (path.endsWith("/")) continue;

    const start = local + 30 + u16(local + 26) + u16(local + 28);
    const bytes = new Uint8Array(buffer, start, size);
    entries.push({ path, read: () => (method ? inflate(bytes) : bytes) });
  }
  return entries;
}
