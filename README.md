# Recipe PWA

A production-ready Progressive Web App (PWA) for browsing recipes from TheMealDB. Built with React + Vite, Tailwind CSS, shadcn/ui, and Node.js/Express.

## Features

- 🔍 **Search & Browse**: Search recipes by name or browse by category
- ⭐ **Favorites**: Save favorite recipes with offline support using IndexedDB
- 📱 **PWA**: Fully installable Progressive Web App with offline capabilities
- 🎨 **Modern UI**: Beautiful, accessible interface built with Tailwind CSS and shadcn/ui
- 🌓 **Dark Mode**: Toggle between light and dark themes
- 📴 **Offline Support**: View cached recipes and favorites when offline
- ⚡ **Fast**: Optimized caching strategies for images, API responses, and static assets
- ♿ **Accessible**: Keyboard navigation, ARIA labels, semantic HTML, and skip links

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **shadcn/ui** for accessible UI components
- **TanStack Query** (React Query) for data fetching and caching
- **React Router** for navigation
- **idb** for IndexedDB operations
- **sonner** for toast notifications

### Backend
- **Node.js** with **Express**
- **TypeScript** for type safety
- **helmet** for security headers
- **cors** for cross-origin requests
- **compression** for response compression

## Project Structure

```
recipe-app/
├── server/                 # Express proxy server
│   ├── src/
│   │   ├── index.ts       # Server entry point
│   │   └── routes/
│   │       └── mealdb.ts  # TheMealDB API proxy routes
│   ├── .env.example       # Environment variables template
│   ├── package.json
│   └── tsconfig.json
│
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── ui/        # shadcn/ui components
│   │   │   ├── Layout.tsx
│   │   │   ├── RecipeCard.tsx
│   │   │   └── ...
│   │   ├── pages/         # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── Details.tsx
│   │   │   └── Favorites.tsx
│   │   ├── features/
│   │   │   └── favorites/
│   │   │       └── db.ts  # IndexedDB helpers
│   │   ├── lib/           # Utilities and API client
│   │   │   ├── api.ts
│   │   │   ├── queryClient.ts
│   │   │   └── utils.ts
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   │   ├── sw.js          # Service Worker
│   │   ├── manifest.webmanifest
│   │   ├── offline.html
│   │   └── icons/         # PWA icons (192x192, 512x512)
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.cjs
│
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 18+ (with npm or yarn)
- TheMealDB API key (default: `1` for development)

### Server Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Copy the environment variables template:
```bash
cp .env.example .env
```

3. Edit `.env` if needed (defaults work for development):
```env
MEALDB_API_BASE=https://www.themealdb.com/api/json/v1
MEALDB_API_KEY=1
PORT=5174
```

4. Install dependencies:
```bash
npm install
```

5. Start the development server:
```bash
npm run dev
```

The server will run on `http://localhost:5174`

### Client Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Set up shadcn/ui components (if needed):
```bash
# shadcn/ui is already configured, but if you need to add more components:
npx shadcn-ui@latest add [component-name]
```

4. Start the development server:
```bash
npm run dev
```

The client will run on `http://localhost:5173` and proxy API requests to the server.

### Running Both Servers

You can run both servers concurrently using separate terminals:

**Terminal 1 (Server):**
```bash
cd server && npm run dev
```

**Terminal 2 (Client):**
```bash
cd client && npm run dev
```

Or use a process manager like `concurrently` or `npm-run-all`:

```bash
# From root directory (if configured)
npm run dev
```

## Environment Variables

### Server (.env)

| Variable | Description | Default |
|----------|-------------|---------|
| `MEALDB_API_BASE` | TheMealDB API base URL | `https://www.themealdb.com/api/json/v1` |
| `MEALDB_API_KEY` | Your TheMealDB API key | `1` (development) |
| `PORT` | Server port | `5174` |
| `CLIENT_ORIGIN` | Allowed CORS origin | `http://localhost:5173` |

## shadcn/ui Setup

The project uses shadcn/ui components. The essential components are already included:

- `Button`
- `Card`
- `Input`
- `Badge`
- `Dialog`
- `Skeleton`
- `Label`

To add more components:

```bash
cd client
npx shadcn-ui@latest add [component-name]
```

Components are configured in `tailwind.config.cjs` and `src/lib/utils.ts`.

## PWA Details

### Service Worker

The service worker (`public/sw.js`) implements the following caching strategies:

1. **App Shell (Precache)**: Caches essential assets on install
2. **API Routes**: Network-First with cache fallback
3. **Images**: Stale-While-Revalidate for optimal performance
4. **Static Assets**: Cache-First for JS/CSS files
5. **HTML Pages**: Network-First with offline.html fallback

### Manifest

The `manifest.webmanifest` file configures:
- App name and description
- Theme colors
- Display mode (standalone)
- Icons (192x192 and 512x512)

### Offline Functionality

- **Favorites**: Fully functional offline using IndexedDB
- **Cached Recipes**: Previously viewed recipes are available offline
- **Offline Page**: Friendly fallback when navigation fails offline
- **Service Worker**: Handles all caching and offline strategies

### Testing Offline

1. Build the app: `cd client && npm run build`
2. Serve the build: `npm run preview` (or use any static server)
3. Open DevTools → Application → Service Workers
4. Check "Offline" checkbox
5. Refresh and test offline functionality

### Installing the PWA

1. Visit the app in a supported browser (Chrome, Edge, Safari, Firefox)
2. Look for the install prompt in the address bar
3. Click "Install" to add to home screen
4. The app will open in standalone mode

## Caching Strategies

### How to Modify Caching

Edit `client/public/sw.js` to adjust caching strategies:

- **Change Cache Version**: Update `CACHE_VERSION` to invalidate old caches
- **Modify Strategies**: Update the `fetch` event listener logic
- **Add Precached Assets**: Update `PRECACHE_ASSETS` array
- **Adjust Cache TTL**: Modify cache headers in server routes (`server/src/routes/mealdb.ts`)

### Current Strategies

| Resource Type | Strategy | Notes |
|--------------|----------|-------|
| App Shell | Precache | Cached on install |
| API Responses | Network First | Falls back to cache if offline |
| Images | Stale-While-Revalidate | Shows cached version while updating |
| Static Assets | Cache First | JS/CSS cached, network fallback |
| HTML Pages | Network First | Shows offline.html if needed |

## API Endpoints

The server proxy exposes these endpoints (all under `/api`):

- `GET /api/search?s={query}` - Search recipes by name
- `GET /api/meal/:id` - Get meal details by ID
- `GET /api/categories` - List all categories (cached)
- `GET /api/filter?c={category}` - Filter meals by category
- `GET /api/random` - Get a random meal

All requests are proxied to TheMealDB with the API key hidden from the client.

## Build & Deploy

### Build

**Server:**
```bash
cd server
npm run build
npm start
```

**Client:**
```bash
cd client
npm run build
```

Output will be in `client/dist/`

### Deploy

**Server (Recommended: Render, Railway, Fly.io):**
1. Set environment variables
2. Build and start the server
3. Configure CORS `CLIENT_ORIGIN` to your client URL

**Client (Recommended: Netlify, Vercel, Cloudflare Pages):**
1. Build the app
2. Deploy the `dist/` folder
3. Ensure service worker and manifest are served correctly
4. Configure redirects for SPA routing (all routes → index.html)

### Example Deploy Configs

**Netlify (`netlify.toml`):**
```toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

**Vercel (`vercel.json`):**
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

## Post-Generation Checklist

After cloning/setting up:

- [ ] Install server dependencies: `cd server && npm install`
- [ ] Install client dependencies: `cd client && npm install`
- [ ] Copy and configure `.env` file in server directory
- [ ] Generate PWA icons:
  - Use [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator)
  - Or create `icon-192x192.png` and `icon-512x512.png` in `client/public/icons/`
- [ ] (Optional) Add more shadcn/ui components as needed
- [ ] Test offline functionality
- [ ] Verify service worker registration in DevTools
- [ ] Test PWA installation

## Icons

Placeholder icons are referenced but need to be generated. To create icons:

1. Create a source image (at least 512x512px)
2. Generate icons using:
   - [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator)
   - [RealFaviconGenerator](https://realfavicongenerator.net/)
   - ImageMagick: `convert icon.png -resize 192x192 icon-192x192.png`

Place the generated icons in `client/public/icons/`:
- `icon-192x192.png`
- `icon-512x512.png`

## Security

- ✅ API keys are never exposed to the client
- ✅ All TheMealDB requests go through the server proxy
- ✅ Security headers via helmet
- ✅ CORS configured for allowed origins only
- ✅ Environment variables for sensitive data

## Accessibility Features

- ✅ Keyboard navigation throughout
- ✅ ARIA labels and roles
- ✅ Semantic HTML landmarks
- ✅ Skip links
- ✅ Focus indicators
- ✅ Alt text for images
- ✅ Screen reader friendly

## Troubleshooting

### Service Worker not registering
- Check browser console for errors
- Ensure HTTPS (or localhost for development)
- Clear cache and hard reload (Ctrl+Shift+R)

### Icons not showing
- Verify icons exist in `public/icons/`
- Check manifest.json paths
- Clear PWA cache in DevTools → Application → Storage

### Offline mode not working
- Verify service worker is active
- Check cache in DevTools → Application → Cache Storage
- Ensure assets are being cached correctly

### API errors
- Verify server is running
- Check CORS configuration
- Verify API key in `.env`
- Check network tab for request/response

## License

MIT

## Credits

- Recipe data provided by [TheMealDB](https://www.themealdb.com/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Built with [Vite](https://vitejs.dev/) and [React](https://react.dev/)
