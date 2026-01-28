import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import compression from 'compression';
import cors from 'cors';
import authRoutes from '@/interfaces/http/routes/authRoutes';
import globalErrorHandler from '@/interfaces/http/middlewares/error';
import { AppError } from '@/shared/errors/AppError';
import logger from '@/shared/utils/logger';
import employeeRoutes from '@/interfaces/http/routes/employeeRoutes';
import { sequelize } from '@/infrastructure/database';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';
import path from 'path';
import { config } from '@/shared/config';

const app = express();

// Security Headers
app.use(helmet());

// Performance: Compression
app.use(compression());

// CORS
app.use(cors());

// Body Parser
app.use(express.json({ limit: '10000kb' }));

// Rate Limiting
const limiter = rateLimit({
    max: config.rateLimit.max,
    windowMs: config.rateLimit.windowMs,
    message: 'Too many requests from this IP, please try again later!'
});
// app.use('/api', limiter);

// Swagger Documentation Setup
const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'High-Concurrency Express API',
            version: '1.0.0',
            description: 'Employee Management System API Documentation'
        },
        servers: [
            {
                url: `http://localhost:${config.port}/api/v1`
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [{
            bearerAuth: []
        }]
    },
    apis: ['./src/interfaces/http/routes/*.ts', './src/interfaces/http/controllers/*.ts']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Serve Uploads statically
app.use(`/${config.upload.dir}`, express.static(path.join(__dirname, `../${config.upload.dir}`)));

// Request Logging
app.use((req: Request, res: Response, next: NextFunction) => {
    logger.info(`${req.method} ${req.url}`);
    next();
});

// Health Check
app.get('/', (req: Request, res: Response) => {
    res.status(200).json({ status: 'ok', message: 'Welcome to High-Concurrency Express API' });
});

app.get('/health', async (req: Request, res: Response) => {
    try {
        await sequelize.authenticate();
        res.status(200).json({
            status: 'ok',
            database: 'connected',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(503).json({
            status: 'error',
            database: 'disconnected',
            message: (error as Error).message
        });
    }
});

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/employees', employeeRoutes);

// 404 handler
app.use((req: Request, res: Response, next: NextFunction) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global Error Handler
app.use(globalErrorHandler as any);

export default app;
