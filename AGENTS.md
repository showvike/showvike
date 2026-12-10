# Repository Guidelines

## Project Structure

- `src/app/` contains the Next.js App Router entry points and global styles. The home route renders `src/components/landing-page.tsx`.
- `src/components/` contains layouts, page sections, and reusable UI primitives. Update portfolio content in `src/data/portfolio.ts`.
- `public/` holds static assets such as profile images and `resume.pdf`.

## Build and Development Commands

Use Node.js 22.13 or later in the 22.x series, or Node.js 24 or later. Run `npm ci` to install dependencies from `package-lock.json`.

- `npm run dev` starts the development server at `http://localhost:9002`.
- `npm run lint` runs ESLint with the Next.js and TypeScript presets.
- `npm run typecheck` generates Next.js route types and checks TypeScript without emitting JavaScript.
- `npm run build` checks types and creates a production build. Run `npm start` to serve it locally.

## Coding Style and Naming

Use TypeScript and TSX with two-space indentation and follow the surrounding file's style. Use PascalCase for React components and kebab-case for component filenames, such as `ThemeToggle` in `theme-toggle.tsx`. Use the `@/` alias for imports from `src/`. Reuse existing UI primitives and Tailwind styles where they fit.

## Testing Guidelines

The repository has no configured test runner or coverage threshold. Run lint, type checking, and a production build before opening a pull request. Verify the affected path in the browser. For visual changes, check mobile and desktop layouts in both light and dark themes.

## Commits and Pull Requests

Write short, descriptive commit subjects such as `Revise README with updated portfolio information`. In the pull request, summarize what changed and why, report the checks you ran, and link related issues when available. Include screenshots for visual changes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
