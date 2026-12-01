# 60秒でわかるSVRC

慶應義塾大学湘南藤沢キャンパスのVRサークル、SVRCの活動を紹介するサイネージ映像。Remotion・React・TypeScriptで編集する。通し版は1920 × 1080、60 fps、60秒。上映・再利用の確認状況は[素材台帳](assets/inventory.csv)に記録している。

## XRKaigi発表

「SVRCの今までとこれから」は、11枚のスライドを手動で送る7分間の発表用モード。地図、七夕祭の写真、LT会の録画は、サイネージ映像と同じ部品を `@remotion/player` で再生する。60秒の映像の構成と仕様は [guidelines/](guidelines/) を参照。

```sh
pnpm dev
pnpm check
pnpm test
```

`pnpm dev` が表示するURLを開く。→、Space、Page Downで進み、←、Page Upで戻る。HomeとEndで最初と最後に移動し、Fで全画面に切り替える。URLの末尾に `#1` から `#11` を付けると、そのスライドを直接開ける。

発表者の画面ではURLに `?presenter=1` を付ける。「投影用ウィンドウを開く」を押し、開いたウィンドウを投影先へ移す。発表者画面でスライドを送ると、同じブラウザーの投影画面にも反映される。

| コマンド | 出力と確認方法 |
| --- | --- |
| `pnpm build` | `dist/` に出力する。`pnpm preview` で配信し、投影画面と発表者画面を確認できる。 |
| `pnpm build:single` | `dist-single/index.html` だけをブラウザーで開けば、ネット接続なしで再生できる。投影用の操作ボタンとキーボードでスライドを送り、発表者画面を使う場合は標準ビルドを選ぶ。 |

単一HTMLの書き出しには、写真の縮小に使う `libwebp` 対応のFFmpegが必要。スライド10（V化祭2027）の日程・テーマ・出展募集の概要は公開済みのプレス記事（https://vr-lifemagazine.com/vkasai-2027/）を参照して反映している。LT録画は内部試写用のため、上映や配布の前に素材台帳に記載した公開範囲を制作担当者に確認する。

公開条件を確認したうえで GitHub Pages の公開元を GitHub Actions に設定すると、`main` へのプッシュで標準ビルドが自動公開される。[投影画面](https://see2et.github.io/promo-video/)・[発表者画面](https://see2et.github.io/promo-video/?presenter=1)

## Studioで開く

リポジトリ直下で実行する。Node.jsは `.node-version`、pnpmは `package.json` のバージョンを使う。初回は `fnm install` でNode.jsを用意し、pnpmがなければ `fnm use` のあとに `npm install --global pnpm@11.22.0` を実行する。

```sh
fnm use
pnpm install --frozen-lockfile
pnpm studio
```

Studioで `SVRC` を選ぶと、`assets/media/music/` のBGMを使って試写できる。

## 変更する場所

| 変更したいもの | 編集先 |
| --- | --- |
| 写真・録画・QR | ファイルは `assets/media/`、使用箇所とトリミングは [assets.ts](src/config/assets.ts)。追加時は[素材台帳](assets/inventory.csv)に出典・利用条件を記録する。 |
| 見出し・説明・レイアウト | 共通の表示文は [copy.ts](src/config/copy.ts)、配置は [src/scenes/](src/scenes/)。構成や文言を変えたら[絵コンテ](guidelines/STORYBOARD.md)も更新する。 |
| 尺・動き | 各区間の長さは [timeline.ts](src/config/timeline.ts)、地図や遷移の動きは [motion.ts](src/config/motion.ts)。隣り合うシーンのつなぎをStudioで通して確認する。[モーション仕様](guidelines/MOTION.md) |
| 配色・文字・余白 | 共通値は [design.ts](src/config/design.ts)。右上のロゴと進行バーは [Overlays.tsx](src/components/Overlays.tsx) で管理する。[デザイン仕様](guidelines/DESIGN.md) |

## 書き出す

```sh
pnpm check
pnpm render
pnpm render:scenes
```

通し版は `out/svrc.mp4`。最後のコマンドはこのMP4をタイムラインに沿って分割し、`out/scenes/` に再生順の11本を出力する。変更後は通し版から順に更新する。シーンの分割にはFFmpegとffprobeを使う。書き出しに既存のChromiumを使う場合は `pnpm render --browser-executable=/usr/bin/chromium` のようにパスを指定する。

上映前に、写真とLT録画の公開範囲を制作担当者に確認する。会場の画面では、無音でも見出しが読めるか、最後の2つのQRを読み取れるか、冒頭へ自然にループするかを通し版で確かめる。
