# Repository Guidelines

## Project Structure

- `src/app/` contains the Next.js App Router entry points and global styles. The home route renders `src/components/landing-page.tsx`.
- `src/components/` contains layouts, page sections, and reusable UI primitives. Update portfolio content in `src/data/portfolio.ts`.
- `src/ai/` contains Genkit configuration and flows. `public/` holds static assets such as profile images and `resume.pdf`.

## Build and Development Commands

Use Node.js 20.9 or later. Run `npm ci` to install dependencies from `package-lock.json`.

- `npm run dev` starts the development server at `http://localhost:9002`.
- `npm run lint` runs ESLint with the Next.js and TypeScript presets.
- `npm run typecheck` checks TypeScript without emitting files.
- `npm run build` creates a production build. Run `npm start` to serve it locally.
- `npm run genkit:dev` starts the Genkit developer UI using `src/ai/dev.ts`.

## Coding Style and Naming

Use TypeScript and TSX with two-space indentation and follow the surrounding file's style. Use PascalCase for React components and kebab-case for component filenames, such as `ThemeToggle` in `theme-toggle.tsx`. Use the `@/` alias for imports from `src/`. Reuse existing UI primitives and Tailwind styles where they fit.

## Testing Guidelines

The repository has no configured test runner or coverage threshold. Run lint, type checking, and a production build before opening a pull request. Verify the affected path in the browser. For visual changes, check mobile and desktop layouts in both light and dark themes.

## Commits and Pull Requests

Write short, descriptive commit subjects such as `Revise README with updated portfolio information`. In the pull request, summarize what changed and why, report the checks you ran, and link related issues when available. Include screenshots for visual changes.
