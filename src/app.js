import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.config.js';
import { logger } from './config/logger.js';
import productRoutes from './routes/product.routes.js';
import userRoutes from './routes/user.routes.js';
import mockRoutes from './routes/mock.routes.js';
import loggerRoutes from './routes/logger.routes.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, _res, next) => {
  logger.http(`${req.method} ${req.originalUrl}`);
  next();
});

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/mocks', mockRoutes);
app.use('/api/logger-test', loggerRoutes);

app.use((req, res) => {
  logger.warning(`Ruta inexistente: ${req.method} ${req.originalUrl}`);
  return res.status(404).json({
    ok: false,
    error: {
      code: 'ROUTE_NOT_FOUND',
      type: 'NOT_FOUND',
      message: `No existe la ruta ${req.method} ${req.originalUrl}`,
      details: null,
    },
  });
});

app.use(errorMiddleware);

export default app;