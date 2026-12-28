# Railway Control Desk — React edition

This folder introduces a React + TypeScript + Tailwind CSS v4 shell for Railway Desk. The existing standalone operations page remains at ../railway-desk.html and is embedded while its train catalogue, reservations, Firebase sync, and analytics are migrated and regression-tested.

## Stack
- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4 via @tailwindcss/vite
- shadcn/ui project configuration (New York style, CSS variables)
- Motion for React for split-flap animation

## Run locally
    npm install
    npm run dev

Build with npm run build; output is written to dist/.

## Aceternity UI
The official Text Flipping Board component documents this install command:
    npx shadcn@latest add @aceternity/text-flipping-board

The local themed component is at src/components/ui/text-flipping-board.tsx and uses Motion. Run the command above from this folder to replace it with the exact upstream registry component after dependencies are installed.

## Existing operations engine
The standalone HTML file is intentionally preserved. It remains the source of the current train and booking behaviour until those modules are migrated individually.