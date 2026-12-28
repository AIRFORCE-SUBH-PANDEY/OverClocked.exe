# Railway Control Desk — React edition

The public entry point is `../railway-desk.html`. It opens this React application after the GitHub Pages build completes.

## Stack
- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4
- shadcn/ui registry configuration
- Aceternity UI Text Flipping Board (Motion for React)

## Aceternity component
From this folder, the official Aceternity registry command is:

```bash
npx shadcn@latest add @aceternity/text-flipping-board
```

The requested `@aceternity/text-flipping-board-demo` name is also attempted first by the deployment workflow; if that registry item is unavailable, the workflow installs the official documented `text-flipping-board` component instead. The component props are `text`, `rows`, `duration`, and `className`.

## Local development

```bash
npm install
npx shadcn@latest add @aceternity/text-flipping-board
npm run dev
```

## Existing Railway Desk operations
The previous standalone operations interface is preserved at `../railway-desk-legacy.html` and embedded below the React board. The existing train catalogue, booking demo, Firebase sync, and analytics remain available there.

## Deployment
The repository workflow builds this Vite app and publishes it under `/railway-desk-app/` on GitHub Pages. The `railway-desk.html` entry redirects to that React app.
