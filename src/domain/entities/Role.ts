export class Role {
    public id: number;
    public name: string;
    public createdAt?: Date;
    public updatedAt?: Date;

    constructor(data: Partial<Role>) {
        this.id = data.id || 0;
        this.name = data.name || '';
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
    }
}
