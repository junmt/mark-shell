# wry 0.57.3 + tauri-apps/wry#1924

crates.io の wry 0.57.3 に、未取り込みの PR https://github.com/tauri-apps/wry/pull/1924 の修正（`src/webview2/mod.rs` の `WM_SETFOCUS` の扱い）を当てたもの。

Windows で mark-shell のウィンドウを行き来すると、日本語入力が壊れる（変換中の文字が画面の左上に出て、確定した文字が二重に入る）のを直すため（issue https://github.com/tauri-apps/wry/issues/1908）。

修正の入った wry がリリースされたら、このフォルダと `src-tauri/Cargo.toml` の `[patch.crates-io]` を消す（https://github.com/junmt/mark-shell/issues/14）。
