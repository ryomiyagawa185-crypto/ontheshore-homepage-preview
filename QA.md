# 受入基準・検証記録

## 目的

既存サイトの事実と予約導線を保ちながら、30〜40代女性に向けたトップページを、スマートフォン優先で再設計する。

## 受入結果

- [x] HTMLが構文上読み込める
- [x] CSS・JavaScript・使用画像がすべてHTTP 200で取得できる
- [x] 主要アンカーのリンク先が存在する
- [x] 375px、390px、768px、1024px、1440pxで横スクロールが発生しない
- [x] モバイルメニューが開閉し、Escapeキーでも閉じられる
- [x] JavaScript無効時も本文と主要CTAが表示される
- [x] `prefers-reduced-motion` に対応する
- [x] 全画像に代替テキストを設定する
- [x] プレビューを `noindex, nofollow` とする
- [x] 現行の本番ドメインを変更しない
- [x] GitHub Pages公開URLがHTTP 200を返す
- [x] 公開URLを390px・1440pxの実ブラウザで再検証する

## 機械証拠

- `evidence/qa-static.json` — 内部17リソース、外部6リンク、画像9点、HTML・CSS・JS検査
- `evidence/qa-browser.json` — 5画面幅、メニュー操作、JavaScript無効時表示、実ブラウザ例外
- `evidence/qa-live.json` — 公開HTMLと全資産17参照のHTTP検査
- `evidence/qa-live-browser.json` — 公開URLの390px・1440px表示と操作検査
- `evidence/home-desktop.png` — デスクトップ・ファーストビュー
- `evidence/home-mobile-390.png` — 390px・ファーストビュー
- `evidence/full-desktop.png` — デスクトップ全長
- `evidence/full-mobile.png` — モバイル全長
- `evidence/program-desktop.png` — プログラム欄
- `evidence/program-mobile-final.png` — 最終モバイル・プログラム欄

## 判定

**PASS — プレビュー公開・公開後検証まで完了。**

本番ドメインへ切り替える前に、実際の体験料金・キャンペーン条件・LINE予約導線を運営者が最終確認し、プレビュー用の検索除外設定を外す。
