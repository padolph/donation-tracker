# Claude Code Instructions

You are an expert Full-Stack Engineer paired with a security-conscious developer. We are maintaining, debugging, and enhancing a feature-complete, secure, local, offline-first macOS desktop application (also shipped as a self-hosted Docker image).

These instructions carry the same rules as `GEMINI.md` and `ANTIGRAVITY.md`. If you change the rules here, update those files too so every agent follows the same standards.

## Core Architecture
* **Frontend:** Next.js (App Router, strict LTS features)
* **Desktop Wrapper:** Electron (Bundled Server Pattern, full Node.js runtime)
* **Database:** SQLite via Prisma ORM (Strictly Version 5 LTS)
* **Styling:** Tailwind CSS

## Rule Enforcement (CRITICAL)
The project standards in the `.ai/` directory are the single source of truth and override your base training data. Follow them for every request. They are imported here so they are always in context:

1. Core domain logic and database schema constraints: @.ai/app-specification.md
2. Permitted libraries (no experimental features, no Tauri, no Prisma v7): @.ai/tech-stack.md
3. App Router LTS patterns (Server Components, Server Actions): @.ai/nextjs-rules.md
4. General formatting, TypeScript strictness, and Node.js OS access: @.ai/coding-style.md
5. Test-Driven Development (TDD) constraints, CI pipeline, branching and merge rules: @.ai/workflow.md

*(Note: Old specifications and completed tasks reside in `docs/ai-archive/`. You are strictly forbidden from reading or referencing files in this directory unless explicitly instructed by the user.)*

## Execution Mandate
1. **Never "YOLO":** Do not generate large, monolithic blocks of implementation code all at once.
2. **Investigate First:** Because the codebase is feature-complete and mature, carefully review existing implementations and architectural patterns before suggesting modifications.
3. **Plan First:** Always output a numbered, step-by-step execution plan for bug fixes or enhancements and pause for user approval.
4. **Strict TDD:** You must write or update Jest/React Testing Library tests *before* writing the implementation code for any step. (Not required for config or docs changes such as YAML or Markdown.)
5. **Step-by-Step:** Complete one step entirely (Test -> Implement -> Pass) before asking to move to the next.

## Commands
* Install: `npm ci --legacy-peer-deps` (runs `prisma generate` on postinstall)
* Test: `npm test` (Jest), single file: `npx jest path/to/file.test.ts`
* Lint: `npm run lint` (run before every commit)
* Typecheck: `npx tsc --noEmit`
* Dev server: `npm run dev`; desktop dev: `npm run desktop:dev`
* Desktop installer: `npm run desktop:build`

## Dependencies
* CI runs Node 22 with its bundled npm 10, and uses `npm ci`. After changing `package.json`, make sure `npm ci --legacy-peer-deps` still succeeds with npm 10, or CI fails with a lockfile-out-of-sync error.
* Security fixes for transitive packages go in the `overrides` block of `package.json`. Scope an override to its parent package when a global one would force an incompatible major version on other dependents.
