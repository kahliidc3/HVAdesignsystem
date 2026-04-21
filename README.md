# HVA Design System

A production-ready design system and UI demo playground built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

This repository combines reusable UI foundations (`src/components/ui`), higher-level product patterns (`src/components/patterns`), and complete demo pages (`src/app/(demos)`) to accelerate consistent interface development.

## Highlights

- Reusable base UI components for common product needs
- Composable layout and interaction patterns
- Demo experiences for common product surfaces (dashboard, ecommerce, inbox, auth, admin, and more)
- Theme support and shared chart styling utilities
- Modern app architecture with Next.js App Router

## Tech Stack

- Next.js 16
- React 19
- TypeScript 5
- Tailwind CSS v4
- Base UI (`@base-ui/react`)
- ECharts + `echarts-for-react`
- Lucide icons

## Project Structure

```text
src/
  app/
    (demos)/        # End-to-end demo pages
    (docs)/         # Design system documentation pages
  components/
    ui/             # Primitive reusable components
    patterns/       # Product-level UI patterns
    theme/          # Theme provider and toggle
  hooks/            # Reusable hooks
  lib/              # Shared utilities and chart theme helpers
  types/            # Shared TypeScript types
```

## Getting Started

### 1) Install dependencies

Use one package manager consistently:

```bash
npm install
```

or

```bash
pnpm install
```

### 2) Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
npm run dev      # Start Next.js dev server (Turbopack)
npm run build    # Build for production
npm run start    # Run production server
npm run lint     # Run ESLint
```

## Routes

Main routes are organized under grouped segments:

- `/` - Design system entry page
- `/(docs)/*` - Documentation pages (`components`, `tokens`, `motion`)
- `/(demos)/*` - Demo applications and templates

Examples from demos:

- `/crm-dashboard`
- `/ecommerce`
- `/inbox`
- `/admin-settings`
- `/auth-pages`
- `/social-feed`
- `/saas-landing`

## Development Notes

- Build outputs such as `.next/` are gitignored and excluded from version control.
- Keep new UI primitives in `src/components/ui` and composite patterns in `src/components/patterns`.
- Prefer extending existing tokens and shared utilities before introducing one-off styles.

## Contributing

1. Create a branch from `main`.
2. Make focused changes with clear commit messages.
3. Run lint and relevant checks before opening a PR.

## License

No license has been declared yet. Add a `LICENSE` file if you want to open-source usage terms.
