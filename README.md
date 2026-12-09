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

## LP（サテライトサイト用）— `lp/`

立川＋ヨガ／ホットヨガ／溶岩ホットヨガ／キックボクササイズ を狙う1ページLP。

- `lp/index.html` — 本文・JSON-LD（HealthClub＋SportsActivityLocation／FAQPage／BreadcrumbList）
- `lp/lp.css` / `lp/lp.js` — デザインと動き。画像は `../images/` を共用
- 体験価格は 2027-01-01 0:00 JST を過ぎると JS が ¥3,278 表示へ自動で切り替える（HTML 本文と JSON-LD は手で更新が必要）
- CTA クリックは `dataLayer` に `lp_cta_click`（`cta_position` 付き）を積む。GTM/GA4 を入れれば計測できる
- 年間会員・ピラティスのみ会員は載せない

サテライトサイトへ載せるとき：`<meta name="robots">` を外し、公開URLで `<link rel="canonical">` と `og:url` を足す。
料金・時間・体験条件は 2026-12-09 に ontheshore.jp の トップ／料金／プログラム で確認した値。
