# Todo List - Liquid Glass Edition

A beautiful todo list app built with **real Liquid Glass components** from [liquidglass.onemorethink.dev](https://liquidglass.onemorethink.dev/docs).

## Tech Stack

- **React 19** - Latest React with transitional elements
- **Tailwind CSS v4** - Modern utility-first CSS
- **Liquid Glass** - WebGL2-based glass components (installed via shadcn CLI)
- **@ui-sdk/react** - UI behavior primitives
- **Three.js** - 3D graphics for glass effects

## Components Used

- `GlassButton` - Glass effect buttons
- `GlassCard` - Frosted glass card container
- `GlassInput` - Text input with glass droplet clear button
- `GlassTabs` - Segmented control with sliding glass lens
- `Checkbox` (from controls) - Glass checkbox with WebGL canvas

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The built output is in `dist/` folder.

## Deploy to Netlify

### Option 1: Connect GitHub Repo (Recommended)

1. Push this code to GitHub
2. Go to [Netlify Dashboard](https://app.netlify.com)
3. Click "Add new site" → "Import existing project"
4. Select GitHub and choose this repo
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy"

### Option 2: Manual Deploy

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy to production
netlify deploy --prod --dir=dist
```

## Features

- Add, complete, and delete todos
- Filter by All/Active/Done
- LocalStorage persistence
- Beautiful glass morphism UI
- Mobile responsive
- WebGL2-based glass effects

## Project Structure

```
src/
├── components/liquid-glass/   # All 38 Liquid Glass components
│   ├── glass-button.tsx
│   ├── glass-card.tsx
│   ├── glass-input.tsx
│   ├── glass-tabs.tsx
│   ├── engine.ts             # WebGL2 engine
│   ├── dom-snapshot.ts       # DOM to canvas painter
│   └── controls/             # Checkbox, Switch, Slider
├── App.tsx                    # Main todo app
├── index.css                  # Tailwind + custom styles
└── main.tsx                   # React entry point
```

## Credits

- Liquid Glass library by [Bilal Gursen](https://github.com/bilalgursen/liquid-glass)
- MIT Licensed
