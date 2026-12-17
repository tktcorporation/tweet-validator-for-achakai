import { configDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    // テンプレート（tktcorporation/.github）から ziku で同期されるファイルのテストは
    // bun:test で書かれ、bun test で実行する前提なので、vitest の対象から外す
    exclude: [
      ...configDefaults.exclude,
      '.claude/**',
      '.codex/**',
      '.cursor/**',
      'scripts/docs-lifecycle/**',
      'tools/agent-fleet/**',
    ],
  },
});
