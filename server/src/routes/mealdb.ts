import express, { Request, Response } from 'express';

const router = express.Router();

const MEALDB_API_BASE = process.env.MEALDB_API_BASE || 'https://www.themealdb.com/api/json/v1';
const MEALDB_API_KEY = process.env.MEALDB_API_KEY || '1';
const API_URL = `${MEALDB_API_BASE}/${MEALDB_API_KEY}`;

/**
 * Proxy request to TheMealDB API
 */
async function proxyRequest(endpoint: string, res: Response, cacheHeaders = true) {
  try {
    const url = `${API_URL}/${endpoint}`;
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(response.status).json({ error: 'TheMealDB API error' });
    }

    const data = await response.json();

    // Set caching headers (adjust TTL based on endpoint)
    if (cacheHeaders) {
      const maxAge = endpoint.includes('categories') ? 3600 : 300; // 1 hour for categories, 5 min for others
      res.set('Cache-Control', `public, max-age=${maxAge}`);
    }

    res.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: 'Failed to fetch from TheMealDB' });
  }
}

/**
 * GET /api/search?s=query
 * Search meals by name
 */
router.get('/search', (req: Request, res: Response) => {
  const query = req.query.s as string;
  if (!query) {
    return res.status(400).json({ error: 'Query parameter "s" is required' });
  }
  proxyRequest(`search.php?s=${encodeURIComponent(query)}`, res);
});

/**
 * GET /api/meal/:id
 * Get meal details by ID
 */
router.get('/meal/:id', (req: Request, res: Response) => {
  const id = req.params.id;
  if (!id) {
    return res.status(400).json({ error: 'Meal ID is required' });
  }
  proxyRequest(`lookup.php?i=${encodeURIComponent(id)}`, res);
});

/**
 * GET /api/categories
 * Get list of categories (cached via HTTP cache headers)
 */
router.get('/categories', (req: Request, res: Response) => {
  // Categories are cached via HTTP cache headers (1 hour TTL)
  proxyRequest('categories.php', res, true);
});

/**
 * GET /api/filter?c=category
 * Filter meals by category
 */
router.get('/filter', (req: Request, res: Response) => {
  const category = req.query.c as string;
  if (!category) {
    return res.status(400).json({ error: 'Category parameter "c" is required' });
  }
  proxyRequest(`filter.php?c=${encodeURIComponent(category)}`, res);
});

/**
 * GET /api/random
 * Get a random meal
 */
router.get('/random', (req: Request, res: Response) => {
  proxyRequest('random.php', res);
});

export { router as mealdbRouter };
