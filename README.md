# React GitHub Actions Lab

A small React + Vite project prepared for GitHub Actions practice.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run test:run
npm run build
```

## Available scripts
- `npm run dev` — start the Vite development server
- `npm run lint` — run ESLint
- `npm test` — run Vitest in watch mode
- `npm run test:run` — run tests once (CI-friendly)
- `npm run build` — create the production build in `dist/`

## GitHub Actions practice
Use this project to create workflows for:
1. One job with checkout, setup Node, install, lint, test, and build steps.
2. Separate lint, test, and build jobs running in parallel.
3. Sequential jobs using `needs`.
4. Uploading and downloading build artifacts.

Deployment can be added as a separate later practical.
