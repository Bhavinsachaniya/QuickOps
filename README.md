# QuickOps

QuickOps is a Next.js App Router marketing application built with a hybrid **Atomic Design** and **Feature-Based Architecture**, centralized CSS design tokens, co-located CSS Modules, and `@phosphor-icons/react`.

## Tech Stack

- **Framework**: Next.js 16.5 (App Router, static export via `output: "export"`)
- **UI**: React 19, TypeScript (strict mode)
- **Styling**: CSS Modules with primitive & semantic design tokens (`src/styles/`)
- **Fonts**: `@fontsource/inter`, `@fontsource/manrope`
- **Icons**: `@phosphor-icons/react`

## Routes

| Route group | URL | Purpose |
|---|---|---|
| `(marketing)` | `/` | Public marketing landing page |

## Project Structure

```text
src/
├── app/
│   ├── (marketing)/        # Marketing layout, page, and route-level styles
│   ├── globals.css         # Token, reset, and utility imports
│   ├── icon.svg            # App icon
│   └── layout.tsx          # Root HTML layout & metadata
├── components/
│   ├── atoms/              # Shared UI primitives (Badge, BrandLogo, Button, Icon, Input, SectionDivider, Typography)
│   ├── layout/             # Shared layout primitives (Container)
│   └── molecules/          # Composed UI controls (AvatarGroup, FormField, SearchBar)
├── features/
│   └── marketing/
│       ├── components/     # MarketingNavbar, MarketingFooter
│       └── sections/       # Hero, TrustedTeams, Services, Impact, Work, Process, Testimonials, About, Engagement, Faq
└── styles/
    ├── tokens/             # primitives.css, semantic.css
    ├── reset.css
    └── utilities.css
```

## Development Commands

```bash
npm install         # Install dependencies
npm run dev         # Start local development server
npm run typecheck   # Run TypeScript type checks (tsc --noEmit)
npm run lint        # Run ESLint
npm run build       # Create static production build (outputs to out/)
```

## Documentation

- [Architecture Guide](docs/architecture.md)
- [Design System](docs/design-system.md)
- [Naming Conventions](docs/naming-conventions.md)
- [Contributing Guide](docs/contributing.md)
