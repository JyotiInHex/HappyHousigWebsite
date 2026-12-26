# Happy Housing Website

React, TypeScript, Vite and Tailwind CSS v4.

## Development

- Install dependencies: `npm ci`
- Start development: `npm run dev`
- Type check: `npx tsc --noEmit`
- Build: `npm run build`
- Preview: `npm run preview`

## Structure

- `src/main.tsx`: React entry point and global CSS import.
- `src/App.tsx`: Root application component.
- `src/global.css`: Tailwind CSS and global styles.
- `src/components/`, `src/pages/`, `src/hooks/`, `src/services/`, `src/data/`, `src/types/`, `src/utils/`, `src/common/`, `src/styles/`: Application modules.
- `public/`: Static assets.
- `@/`: Alias for `src/`.

Keep components modular, preserve strict TypeScript checks, and use Tailwind CSS v4 utilities. Keep global element defaults in `@layer base`.
