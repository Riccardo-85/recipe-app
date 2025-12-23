import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { mealdbRouter } from './routes/mealdb.js';

const app = express();
const PORT = process.env.PORT || 5174;

// Security middleware
app.use(helmet({
  crossOriginEmbedderPolicy: false, // Allow images from external sources
  contentSecurityPolicy: false, // Disable CSP for API proxy (adjust as needed)
}));

// CORS - allow client origin
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));

// Compression middleware
app.use(compression());

// Body parsing
app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api', mealdbRouter);

// Error handling middleware
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 TheMealDB API: ${process.env.MEALDB_API_BASE}/${process.env.MEALDB_API_KEY}`);
});
