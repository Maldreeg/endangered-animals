# Endangered Animals Globe

Static Next.js site that showcases endangered animals around a rotating globe.

## First-time setup (team)

### Prerequisites

- Node.js 18+ (Node 20 recommended)
- npm (comes with Node)

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Demo route: [http://localhost:3000/demo](http://localhost:3000/demo)

If port 3000 is in use:

```bash
npm run dev -- -p 3001
```

## Useful scripts

```bash
npm run lint
npm run build
npm run start
```

## Where to edit

- Main page: [app/page.tsx](app/page.tsx)
- Globe component: [components/ui/cobe-globe-polaroids.tsx](components/ui/cobe-globe-polaroids.tsx)
- Global styles: [app/globals.css](app/globals.css)
