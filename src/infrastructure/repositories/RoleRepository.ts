import { BaseRepository } from './BaseRepository';
import { Role } from '@/infrastructure/database';

export class RoleRepository extends BaseRepository<Role> {
    constructor() {
        super(Role);
    }

    async findByName(name: string): Promise<Role | null> {
        return await this.findOne({ where: { name } });
    }
}

export default new RoleRepository();
