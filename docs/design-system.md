# Design System

## Token Layers

1. **Primitive tokens** (`src/styles/tokens/primitives.css`): Raw colors, spacing, radii, typography, and motion curves.
2. **Semantic tokens** (`src/styles/tokens/semantic.css`): Functional mappings such as `--layout-max-width`, `--layout-gutter-mobile`, `--color-border-subtle`, and `--color-action-primary`.

## Layout Specifications

- Maximum content width: `1280px` (`--page-width`)
- Mobile horizontal gutter: `24px` (`--page-width: calc(100% - 48px)` at `<= 767px`)
- Vertical border color: `#ececec` (`--color-border-subtle`)

## Icons

All UI and social icons use `@phosphor-icons/react` (with `@phosphor-icons/react/dist/ssr` for Server Components).
