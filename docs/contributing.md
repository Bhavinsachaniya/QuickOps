# Contributing

## Adding a New Route

Create a page inside the appropriate route group in `src/app/(marketing)/`, `src/app/(auth)/`, or `src/app/(dashboard)/` with a `page.tsx` file.

## Adding a New Feature Module

1. Create a kebab-case folder in `src/features/<feature-name>/`.
2. Organize components under `components/` or `sections/` using `ComponentName/{ComponentName.tsx, ComponentName.module.css, index.ts}`.
3. Keep domain data under `data/`.

## Creating a Reusable Component

1. Place feature-agnostic primitives in `src/components/atoms/` or `src/components/molecules/`.
2. Co-locate a `*.module.css` stylesheet and export explicitly from `index.ts`.

## Adding a Design Token

1. Add raw values to `src/styles/tokens/primitives.css`.
2. Map functional aliases in `src/styles/tokens/semantic.css`.

## Verification

Run before committing:

```bash
npm run typecheck
npm run lint
npm run build
```
