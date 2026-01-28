import express, { Request, Response, NextFunction } from 'express';
import authController from '@/interfaces/http/controllers/AuthController';
import { registerSchema, loginSchema } from '@/interfaces/http/middlewares/validation';
import { auth, restrictTo } from '@/interfaces/http/middlewares/auth';
import { Schema } from 'joi';

const router = express.Router();

const validate = (schema: Schema) => (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body);
    if (error) {
        return res.status(400).json({
            status: 'fail',
            message: error.details[0].message
        });
    }
    next();
};

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 */
router.post('/register', validate(registerSchema), authController.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post('/login', validate(loginSchema), authController.login);

// Protected route example
router.get('/me', auth as any, authController.getMe);

// Admin only route example
router.get('/admin-only', auth as any, restrictTo('ADMIN'), (req: Request, res: Response) => {
    res.status(200).json({
        status: 'success',
        message: 'Welcome Admin!'
    });
});

export default router;
