import { Request, Response, NextFunction } from 'express';
import logger from '@/shared/utils/logger';
import { AppError } from '@/shared/errors/AppError';

export default (err: any, req: Request, res: Response, next: NextFunction) => {
    const statusCode = err.statusCode || 500;
    const status = err.status || 'error';

    // Log the full error to terminal/files
    logger.error(err);

    // Send generic response to user (hide error codes/stacks)
    res.status(statusCode).json({
        status: status,
        message: err.isOperational || process.env.NODE_ENV === 'development'
            ? err.message
            : 'Something went very wrong!'
    });
};
