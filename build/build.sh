#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

commit=3a0f571449af1861bebfafabf01fe53c327aa98a # 2026-12-24

rm -rf work/src && mkdir -p work/src
curl -fsSL "https://github.com/doukutsu-rs/doukutsu-rs/archive/$commit.tar.gz" | tar -xzm --strip-components=1 -C work/src
curl -fsSL -o work/dou_1006.zip https://studiopixel.jp/binaries/dou_1006.zip
patch -d work/src -p1 -s <web-support.patch

# 公開するファイルに、手元のパスを残さない。
RUSTFLAGS="--remap-path-prefix=$HOME=~" cargo build --manifest-path work/src/Cargo.toml --target-dir work/target \
	--locked --release --lib --target wasm32-unknown-unknown --no-default-features --features default-base,backend-web
wasm-bindgen --target web --no-typescript --out-dir work/pkg work/target/wasm32-unknown-unknown/release/doukutsu_rs.wasm
