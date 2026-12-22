# QuickOps

Next.js App Router project organized by Atomic Design. The homepage converts the supplied QuickOps HTML reference into React components.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. The demo dashboard remains at `/dashboard` and its sign-in form at `/login`.

## Structure

```text
src/
  app/                  Routes and global styles
  components/
    atoms/              Button, Input, Icon, Badge, Typography
    molecules/          SearchBar, FormField, AvatarGroup
    organisms/          Navigation, footer, sections, grids
    templates/          Marketing, dashboard, authentication layouts
    pages/              Screens with content and interactions
  data/                 Demo product data
public/projects/        Local project image assets
```

The homepage uses the primary and secondary XL button variants and has a 1120px page container with `#dedede` borders on both sides. All four project images are stored locally in `public/projects/`.

# QuickOps
