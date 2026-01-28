import { Request, Response, NextFunction } from 'express';
import registerUseCase from '@/application/use-cases/auth/RegisterUseCase';
import loginUseCase from '@/application/use-cases/auth/LoginUseCase';
import { sendResponse } from '@/shared/utils/response';

class AuthController {
    async register(req: Request, res: Response, next: NextFunction) {
        try {
            const user = await registerUseCase.execute(req.body);
            return sendResponse(res, 201, { data: { user } }, 'User registered successfully');
        } catch (error) {
            next(error);
        }
    }

    async login(req: Request, res: Response, next: NextFunction) {
        try {
            const { user, token } = await loginUseCase.execute(req.body);
            return sendResponse(res, 200, { token, data: { user } }, 'Login successful');
        } catch (error) {
            next(error);
        }
    }

    getMe(req: any, res: Response) {
        return sendResponse(res, 200, { data: { user: req.user } }, 'User profile retrieved successfully');
    }
}

export default new AuthController();
