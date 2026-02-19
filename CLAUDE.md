# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start development server at http://localhost:3000
npm run build     # Production build
npm run lint      # Run ESLint
npm run test      # Run Vitest in watch mode
npx vitest run    # Run tests once (no watch)
npx vitest run tests/components/Navbar.test.tsx  # Run a single test file
```

## Architecture

**Next.js App Router** with two route groups that share nothing except the root layout:

- `app/(public)/` — unauthenticated pages (`/`, `/login`, `/signup`, `/preview`). The splash page (`page.tsx`) is intended to redirect users based on auth state: authenticated → `/heists`, unauthenticated → `/login`.
- `app/(dashboard)/` — protected pages under `/heists`. Wraps all routes in a layout that includes the `Navbar`.

**Path alias:** `@/*` maps to the repo root, so `@/components/Navbar` resolves correctly.

**Styling:** Tailwind CSS v4 (configured via PostCSS, not `tailwind.config`). Custom theme tokens are defined in `app/globals.css` under `@theme` and are available as Tailwind utilities (e.g. `text-primary`, `bg-dark`). Reusable layout classes (`.page-content`, `.center-content`) are also defined there. Per-component scoped styles use CSS Modules.

**Testing:** Vitest with jsdom and `@testing-library/react`. Vitest globals (`describe`, `it`, `expect`) are available without imports. Tests live in `tests/` mirroring the source structure.

## Additional Coding Preferences

- Do NOT use semicolons for JavaScript or TypeScript code.
- Do NOT apply tailwind classes directly in component templates unless essential or just 1 at most. If an element needs more than a single tailwind class, combine them into a custom class using the `@apply` directive.
- Use minimal project dependencies where possible.
- Use the `git switch -c` command to switch to new branches, not `git checkout`.
