import { Response } from 'express';

export const sendResponse = (res: Response, statusCode: number, data: any, message: string = 'Success') => {
    return res.status(statusCode).json({
        status: statusCode < 400 ? 'success' : 'error',
        message,
        ...data,
    });
};

export const sendError = (res: Response, statusCode: number, message: string) => {
    return res.status(statusCode).json({
        status: 'error',
        message,
    });
};
