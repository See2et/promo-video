# 60秒でわかるSVRC

慶應義塾大学湘南藤沢キャンパスのVRサークル、SVRCの活動を紹介するサイネージ映像。Remotion・React・TypeScriptで編集する。通し版は1920 × 1080、60 fps、60秒。上映・再利用の確認状況は[素材台帳](assets/inventory.csv)に記録している。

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
