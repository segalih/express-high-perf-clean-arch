import { BaseRepository } from './BaseRepository';
import { Document } from '../database';

class DocumentRepository extends BaseRepository<any> {
    constructor() {
        super(Document);
    }

    async findByEmployeeId(employeeId: number) {
        return await this.model.findAll({ where: { employeeId } });
    }
}

export default new DocumentRepository();
