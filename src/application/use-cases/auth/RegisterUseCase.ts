import userRepository from '@/infrastructure/repositories/UserRepository';
import roleRepository from '@/infrastructure/repositories/RoleRepository';
import { AppError } from '@/shared/errors/AppError';
import { HttpStatusCode } from 'axios';

class RegisterUseCase {
    async execute(userData: any) {
        const existingUser = await userRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new AppError('Email already exists', HttpStatusCode.BadRequest);
        }

        const existingUsername = await userRepository.findByUsername(userData.username);
        if (existingUsername) {
            throw new AppError('Username already exists', HttpStatusCode.BadRequest);
        }

        let role = await roleRepository.findByName(userData.role || 'USER');
        if (!role) {
            role = await roleRepository.findByName('USER');
        }

        if (!role) {
            throw new AppError('Default role not found', HttpStatusCode.InternalServerError);
        }
        const newUser = await userRepository.create({
            ...userData,
            roleId: role.id
        });

        return newUser;
    }
}

export default new RegisterUseCase();
