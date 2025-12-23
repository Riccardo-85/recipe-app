# Project Structure

```
recipe-app/
├── server/                          # Express proxy server
│   ├── src/
│   │   ├── index.ts                # Server entry point (Express setup, middleware, routes)
│   │   └── routes/
│   │       └── mealdb.ts           # TheMealDB API proxy routes (search, meal, categories, filter, random)
│   ├── .env.example                # Environment variables template
│   ├── .gitignore
│   ├── package.json
│   └── tsconfig.json
│
├── client/                          # React frontend (PWA)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/                 # shadcn/ui components
│   │   │   │   ├── button.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── badge.tsx
│   │   │   │   ├── dialog.tsx
│   │   │   │   ├── skeleton.tsx
│   │   │   │   └── label.tsx
│   │   │   ├── Layout.tsx          # Main layout (header, footer, navigation)
│   │   │   ├── RecipeCard.tsx      # Recipe card component
│   │   │   ├── RecipeCardSkeleton.tsx  # Loading skeleton for cards
│   │   │   ├── ErrorBoundary.tsx   # Error boundary component
│   │   │   └── ThemeToggle.tsx     # Dark/light theme toggle
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.tsx            # Home page (search, categories, results grid)
│   │   │   ├── Details.tsx         # Recipe details page
│   │   │   └── Favorites.tsx       # Favorites page (offline-enabled)
│   │   │
│   │   ├── features/
│   │   │   └── favorites/
│   │   │       └── db.ts           # IndexedDB helpers (saveFavorite, removeFavorite, etc.)
│   │   │
│   │   ├── lib/
│   │   │   ├── api.ts              # API client (searchMeals, getMealById, etc.)
│   │   │   ├── queryClient.ts      # TanStack Query client configuration
│   │   │   └── utils.ts            # Utility functions (cn helper for Tailwind)
│   │   │
│   │   ├── styles/
│   │   │   └── globals.css         # Global styles, Tailwind directives, theme variables
│   │   │
│   │   ├── App.tsx                 # Main App component (routing, SW registration, error boundary)
│   │   └── main.tsx                # React entry point
│   │
│   ├── public/
│   │   ├── sw.js                   # Service Worker (caching strategies)
│   │   ├── manifest.webmanifest    # PWA manifest
│   │   ├── offline.html            # Offline fallback page
│   │   └── icons/
│   │       ├── .gitkeep
│   │       ├── generate-icons.html # Helper HTML to generate placeholder icons
│   │       ├── icon-192x192.png    # (to be generated)
│   │       └── icon-512x512.png    # (to be generated)
│   │
│   ├── .gitignore
│   ├── index.html                  # HTML entry point
│   ├── package.json
│   ├── vite.config.ts              # Vite configuration
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   ├── tailwind.config.cjs         # Tailwind CSS configuration
│   └── postcss.config.cjs          # PostCSS configuration
│
├── README.md                        # Main documentation
└── PROJECT_STRUCTURE.md             # This file
```

## Key Files Explained

### Server

- **`server/src/index.ts`**: Sets up Express server with security middleware (helmet, cors, compression), error handling, and routes
- **`server/src/routes/mealdb.ts`**: Proxies all TheMealDB API requests, hides API key from client, sets cache headers

### Client

- **`client/src/App.tsx`**: Registers service worker, sets up routing, error boundaries, and toast notifications
- **`client/src/pages/Home.tsx`**: Search interface, category browsing, recipe grid with favorites
- **`client/src/pages/Details.tsx`**: Full recipe view with ingredients, instructions, YouTube link
- **`client/src/pages/Favorites.tsx`**: Offline-enabled favorites view using IndexedDB
- **`client/src/features/favorites/db.ts`**: IndexedDB operations for persistent favorites storage
- **`client/public/sw.js`**: Service worker implementing multiple caching strategies:
  - Precache for app shell
  - Network-First for API routes
  - Stale-While-Revalidate for images
  - Cache-First for static assets
  - Offline fallback for HTML pages

### Configuration

- **`client/tailwind.config.cjs`**: Tailwind theme configuration with shadcn/ui color system
- **`client/vite.config.ts`**: Vite config with path aliases and API proxy
- **`server/.env.example`**: Template for environment variables

## Data Flow

1. **Client** makes request to `/api/*` endpoint
2. **Vite dev server** proxies to Express server (or production API)
3. **Express server** forwards to TheMealDB API with API key
4. **Response** is cached by service worker (client-side) and HTTP cache headers (server-side)
5. **Favorites** are stored in IndexedDB (client-side, works offline)

## Caching Strategy

- **API Responses**: Network-First (service worker), HTTP cache headers (server)
- **Images**: Stale-While-Revalidate (service worker)
- **Static Assets**: Cache-First (service worker)
- **Favorites**: IndexedDB (persistent, offline-enabled)
