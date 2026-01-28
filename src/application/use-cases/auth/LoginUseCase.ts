import userRepository from '@/infrastructure/repositories/UserRepository';
import { AppError } from '@/shared/errors/AppError';
import { HttpStatusCode } from 'axios';
import jwt from 'jsonwebtoken';

class LoginUseCase {
    async execute({ email, password }: any) {
        const user = await userRepository.findByEmailWithPassword(email);
        if (!user || !(await user.comparePassword(password))) {
            throw new AppError('Incorrect email or password', HttpStatusCode.Unauthorized);
        }

        const token = this.generateToken(user);

        return { user, token };
    }

    generateToken(user: any) {
        return jwt.sign(
            { id: user.id, role: user.Role.name },
            (process.env.JWT_SECRET as string) || 'secret',
            { expiresIn: (process.env.JWT_EXPIRES_IN as any) || '1h' }
        );
    }
}

export default new LoginUseCase();
