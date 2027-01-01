<!-- AUTO-GENERATED from AGENTS.md by scripts/sync-ai-rules.sh -->
<!-- DO NOT HAND-EDIT — changes will be overwritten on next sync -->
<!-- To update: edit AGENTS.md, then run: bash scripts/sync-ai-rules.sh -->

# github-notify — Gemini Code Assist Style Guide

## Review Language

- Write all review comments in **Japanese**
- Internal thinking may be in English, but output must be Japanese

## PR Summary

- Write PR summaries in a poetic, readable format (CodeRabbit style)

---

<!-- ===== AGENTS.md CONTENT (auto-synced) ===== -->

# github-notify

Desktop notification app for GitHub events. Built with Tauri (Rust + TypeScript/Vite).

> ⚠️ `.gemini/styleguide.md` and `.github/copilot-instructions.md` are auto-generated from this file
> by `scripts/sync-ai-rules.sh`. Do NOT edit them directly.

## Repository Instructions

- This file is the single entry point. Also read the repository-root `AGENTS.private.md`
  and the instruction files it references before working on this repository.
- `AGENTS.private.md` preserves the existing repository instructions under git-crypt.
  Use the existing authorized key to read it; if it is still encrypted, report the
  access limitation instead of treating those instructions as absent.
- Keep its contents encrypted in Git. Do not copy them into public documentation,
  generated bridge files, logs, or PR descriptions.
- The current stack, commands, and GitHub Project workflow below take precedence
  over older descriptions in the preserved instructions.

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Tauri (Rust + TypeScript) |
| Frontend | Vite + TypeScript |
| Linter | Biome + oxlint |
| Runtime | Node.js ≥25 (frontend) + Rust (backend) |

## Commands

```bash
pnpm install             # Install dependencies
pnpm dev                 # Start Tauri dev server
pnpm build               # Build Tauri desktop app
pnpm lint                # Biome + oxlint lint
pnpm lint:fix            # Auto-fix lint issues
cargo build              # Build Rust backend
cargo test               # Run Rust tests
```

## Coding Rules

- Comments: Japanese, explain *why* only (not what)
- Commit messages: English, Conventional Commits (`feat:`, `fix:`, `chore:`, etc.)
- No `oxlint-disable` / No `eslint-disable` (oxlint honors both; fix root cause)
- No `biome-ignore` that suppresses `noExplicitAny` or `noTsIgnore` (broad forms included) / No `@ts-ignore` inside JSX comments (Biome does not report it)
- `git reset --hard/--soft/--mixed` forbidden
- `--no-verify` forbidden / `--force` forbidden (use `--force-with-lease` only)

## Review points

- A new screen, message, limit, setting or check needs a source in the PR or issue: a person's request, a real failure, a written rule or a measured number. If there is none, ask to remove it.
- For each changed behavior, test one case per input class and the four points around each limit. A test that still passes after reverting the change does not count.
- Count only evidence (screenshots, videos, logs) taken on the current head.
- Fix a problem this PR causes, or that belongs to its goal, in this PR. Do not move it to another issue.
- Before reporting a finding, confirm that users can reach the affected screen or path.
- When a change removes or replaces something, list every leftover (dead code, old docs, unused settings) with `git grep`.

## GitHub Project での作業管理

- この repo のボードの設定は `.github/scrum-board.yml` にある
- 手順は global skill `scrum-board` に従う

## GitHub Actions の点検 skill

`.claude/skills/github-actions-efficiency` と `.claude/skills/github-actions-hardening` は github/awesome-copilot の写しなので直接編集しない。食い違う時はこの節を優先する。

- 点検で起動してよいのは、読むだけの workflow だけ。release・deploy・書き戻しのほか、Slack への投稿や Devin の起動がある物は起動しない。試しの push は点検用に作った枝だけで、`main` には push しない
- 公開リポジトリの `pull_request_target` は 2026-12-02 から既定で遮断される。ラベル付けやコメントにも使わず、`text-checks.yml` と同じ中継と `workflow_run` の形にする
- `workflow_run` で前の run の成果物を取る時は `run-id`・`github-token`・`actions: read` を付け、中身は信頼しない
- `ci.yml` の matrix は別々の検査なので落とさない
- 所要時間は対象の workflow を選び、job の開始と終了で測る
- `github.ref` は `run:` に直接書かず `env:` で渡す
- 途中で止められない workflow と、同じ ref で別の用件が動く workflow（`text-checks-review-relay.yml` など）には、一律のキャンセルも、`github.ref` だけの `concurrency` の組も当てない（`cancel-in-progress: false` でも、待ち中の実行は取り消される）。`paths` の例を使う時は lockfile を足す
