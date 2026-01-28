import { Model, ModelStatic, FindOptions, CreateOptions, UpdateOptions, DestroyOptions } from 'sequelize';

export class BaseRepository<M extends Model> {
    protected model: ModelStatic<M>;

    constructor(model: ModelStatic<M>) {
        this.model = model;
    }

    async findAll(options: FindOptions = {}): Promise<M[]> {
        return await this.model.findAll(options);
    }

    async findById(id: string | number, options: FindOptions = {}): Promise<M | null> {
        return await this.model.findByPk(id, options);
    }

    async findOne(options: FindOptions = {}): Promise<M | null> {
        return await this.model.findOne(options);
    }

    async create(data: any, options: CreateOptions = {}): Promise<M> {
        return await this.model.create(data, options);
    }

    async update(id: string | number, data: any, options: UpdateOptions = { where: {} }): Promise<M | null> {
        const record = await this.findById(id);
        if (!record) return null;
        return await record.update(data, { ...options, where: { id } } as any);
    }

    async delete(id: string | number, options: DestroyOptions = {}): Promise<number | null> {
        const record = await this.findById(id);
        if (!record) return null;
        await record.destroy(options);
        return 1;
    }
}

export default BaseRepository;
