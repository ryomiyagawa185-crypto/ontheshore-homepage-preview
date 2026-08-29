# On the Shore — Homepage Renewal

立川のイタリア溶岩ホットヨガスタジオ「オンザショア」のトップページ刷新案です。
30〜40代の女性を主対象に、健康・美容・運動習慣への関心に応える、落ち着いたブランド体験へ再設計しています。

## 構成

- `index.html` — 1ページ完結のトップページ
- `styles.css` — レスポンシブデザイン、アニメーション、アクセシビリティ対応
- `script.js` — モバイルメニュー、スクロールヘッダー、表示アニメーション
- `images/` — 現行オンザショア公式サイトから取得した自社画像
- `vercel.json` — プレビュー配信用ヘッダー設定
- `robots.txt` — プレビューの検索エンジン登録を防止

## 公開プレビュー

- GitHub Pages: https://ryomiyagawa185-crypto.github.io/ontheshore-homepage-preview/
- 検索エンジン除外: `noindex, nofollow`
- 現行の `ontheshore.jp` には未反映

## ローカル表示

```bash
cd /Users/ryomiyagawa/Projects/ontheshore-homepage
python3 -m http.server 4173
```

ブラウザで `http://127.0.0.1:4173/` を開きます。

## 公開方針

現在はデザイン確認用プレビューとして `noindex, nofollow` を設定しています。
本番ドメインへ反映するときは、次の2点を外してから公開します。

1. `index.html` の robots meta
2. `vercel.json` の `X-Robots-Tag`

現行サイトの予約・料金・プログラムへのリンクは維持し、トップページだけを段階的に差し替えられる構成です。
