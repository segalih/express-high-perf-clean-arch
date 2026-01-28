import { BaseRepository } from './BaseRepository';
import { Employee } from '../database';
import { Op } from 'sequelize';

class EmployeeRepository extends BaseRepository<any> {
    constructor() {
        super(Employee);
    }

    async findByEmail(email: string) {
        return await this.model.findOne({ where: { email }, include: ['documents'] });
    }

    async findById(id: string | number) {
        return await this.model.findByPk(id, { include: ['documents'] });
    }

    async searchEmployees(query: string, limit: number, offset: number) {
        return await this.model.findAndCountAll({
            where: {
                [Op.or]: [
                    { name: { [Op.like]: `%${query}%` } },
                    { email: { [Op.like]: `%${query}%` } },
                    { position: { [Op.like]: `%${query}%` } },
                    { department: { [Op.like]: `%${query}%` } },
                ],
            },
            include: ['documents'],
            limit,
            offset,
            order: [['createdAt', 'DESC']],
        });
    }
}

export default new EmployeeRepository();
