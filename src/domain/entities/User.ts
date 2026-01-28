export class User {
    public id?: string;
    public username: string;
    public email: string;
    public password?: string;
    public roleId: number;
    public role?: string;
    public createdAt?: Date;
    public updatedAt?: Date;

    constructor(data: Partial<User>) {
        this.id = data.id;
        this.username = data.username || '';
        this.email = data.email || '';
        this.password = data.password;
        this.roleId = data.roleId || 0;
        this.role = data.role;
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
    }

    isAdmin(): boolean {
        return this.role === 'ADMIN';
    }
}
