# Web 版 doukutsu-rs

[doukutsu-rs](https://github.com/doukutsu-rs/doukutsu-rs) を、ブラウザで遊べるようにしたもの。

https://kou029w.github.io/doukutsu/

## ビルド

[mise](https://mise.jdx.dev/) を入れて、次を実行する。

```sh
mise install
mise run build # dist/ に出力
mise run start # http://localhost:8000/ で起動 (先に build が必要)
```

## ライセンス

エンジンは MIT ([`build/LICENSE-doukutsu-rs.txt`](build/LICENSE-doukutsu-rs.txt))。
ゲームデータは (C) 開発室Pixel 2004。
ビルド時に[公式サイト](https://studiopixel.jp/doukutsumonogatari/)から取得し、`dist/` に含める。
