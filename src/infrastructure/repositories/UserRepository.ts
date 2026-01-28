import { BaseRepository } from './BaseRepository';
import { User, Role } from '@/infrastructure/database';

export class UserRepository extends BaseRepository<User> {
    constructor() {
        super(User);
    }

    async findByEmail(email: string): Promise<User | null> {
        return await this.findOne({
            where: { email },
            include: [{ model: Role }]
        });
    }

    async findByEmailWithPassword(email: string): Promise<User | null> {
        return await User.scope('withPassword').findOne({
            where: { email },
            include: [{ model: Role }]
        });
    }

    async findByUsername(username: string): Promise<User | null> {
        return await this.findOne({
            where: { username },
            include: [{ model: Role }]
        });
    }
}

export default new UserRepository();
