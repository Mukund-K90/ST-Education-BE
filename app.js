import express from 'express';
import cors from 'cors';
import { connectDb } from './src/config/db.js';
import { errorHandler } from './src/middlewares/error.middleware.js';
import path from 'path';

connectDb();

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Security
app.use(
  cors({
    origin: '*',
    credentials: true,
  }),
);

import authRoutes from './src/routes/auth.routes.js';
import courseRoutes from './src/routes/course.routes.js';

app.use('/auth', authRoutes);
app.use('/courses', courseRoutes);

//Global error handler
app.use(errorHandler);

export default app;
