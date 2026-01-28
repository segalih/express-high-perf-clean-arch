export class Employee {
    public id?: number;
    public name: string;
    public email: string;
    public phone: string;
    public position: string;
    public department: string;
    public status: 'active' | 'inactive';
    public createdAt?: Date;
    public updatedAt?: Date;
    public deletedAt?: Date | null;

    constructor(data: Partial<Employee>) {
        this.id = data.id;
        this.name = data.name || '';
        this.email = data.email || '';
        this.phone = data.phone || '';
        this.position = data.position || '';
        this.department = data.department || '';
        this.status = data.status || 'active';
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
        this.deletedAt = data.deletedAt;
    }
}
