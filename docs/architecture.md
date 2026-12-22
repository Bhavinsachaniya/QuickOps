# Architecture

QuickOps combines Next.js App Router route groups, Atomic Design for shared UI primitives, and Feature-Based modules for domain code.

## Dependency Direction

```text
App Router (src/app/)
    ↓
Feature Modules (src/features/)
    ↓
Shared Components (src/components/)
    ↓
Shared Foundations (src/styles/)
```

## Directory Responsibilities

- `src/app/`: Route groups (`(marketing)`, `(auth)`, `(dashboard)`), route layouts, global styles, and route metadata.
- `src/components/atoms/`: Reusable UI primitives (`Button`, `Badge`, `BrandLogo`, `Icon`, `Input`, `SectionDivider`, `Typography`).
- `src/components/molecules/`: Composed reusable UI controls (`AvatarGroup`, `FormField`, `SearchBar`).
- `src/components/layout/`: Shared layout primitives (`Container`).
- `src/features/marketing/`: Marketing navbar, footer, and 10 section modules.
- `src/features/dashboard/`: Dashboard navbar, sidebar, footer, catalog, product grid, and product data.
- `src/features/auth/`: Authentication form components.
- `src/styles/`: Primitive tokens, semantic tokens, CSS reset, and utilities.

## Server and Client Boundaries

- App Router layouts and pages are Server Components by default.
- `"use client"` is scoped only to interactive leaf components (`Button`, `MarketingFooter`, `TestimonialsSection`, `FaqSection`, `DashboardCatalog`, `LoginForm`).
