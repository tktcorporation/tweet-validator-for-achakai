# あ茶会 Tweet Validator

あ茶会イベントの告知ツイートが決まった形式（ハッシュタグ・日付・時間・場所）に従っているかを検証する Web ツール。使い方と検証の中身は [README.md](README.md) にある。

## コマンド

npm を使う（`package-lock.json`）。

- `npm run dev`: 開発サーバー（Vite）
- `npm run lint`: Biome の検査
- `npm run typecheck`: `tsc -b`
- `npm test`: Vitest

`.claude/`、`scripts/docs-lifecycle`、`tools/agent-fleet` などテンプレートから同期した bun 用のファイルは、上の検査の対象外にしている（`biome.json`、`tsconfig.scripts.json`、`vitest.config.ts`）。
