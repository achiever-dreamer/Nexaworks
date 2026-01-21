import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import apiRoutes from './routes/api';
import authRoutes from './routes/auth';

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// ============= MIDDLEWARE =============
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ============= LOGGING MIDDLEWARE =============
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ============= DATABASE CONNECTION =============
connectDB();

// ============= ROUTES =============
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);

// ============= HEALTH CHECK =============
app.get('/', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'NexaWorks Backend API is running',
    version: '1.0.0',
  });
});

// ============= 404 HANDLER =============
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.path} not found`,
  });
});

// ============= ERROR HANDLER =============
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

// ============= START SERVER =============
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════╗
║  🚀 NexaWorks Backend Running       ║
║  Port: ${PORT}
║  Database: MongoDB                  ║
║  Env: ${process.env.NODE_ENV || 'development'}
╚════════════════════════════════════╝
  `);
});
