import request from 'supertest';
import app from '@/app';
import { sequelize, User, Role } from '@/infrastructure/database';
import jwt from 'jsonwebtoken';

describe('Employee API Integration Tests', () => {
    let token: string;

    beforeAll(async () => {
        await sequelize.sync({ force: false });

        // Get Admin User for auth
        const user: any = await User.findOne({
            where: { username: 'admin' },
            include: [{ model: Role }]
        });

        token = jwt.sign(
            { id: user.id, role: user.Role.name },
            (process.env.JWT_SECRET as string) || 'secret',
            { expiresIn: '1h' }
        );
    });

    it('should list employees', async () => {
        const res = await request(app)
            .get('/api/v1/employees')
            .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
        expect(res.body.status).toBe('success');
        expect(Array.isArray(res.body.employees)).toBe(true);
    });

    it('should create a new employee', async () => {
        const newEmployee = {
            name: 'Test Employee',
            email: 'test@employee.com',
            phone: '1122334455',
            position: 'Tester',
            department: 'QA',
            status: 'active'
        };

        const res = await request(app)
            .post('/api/v1/employees')
            .set('Authorization', `Bearer ${token}`)
            .send(newEmployee);

        expect(res.status).toBe(201);
        expect(res.body.data.employee.name).toBe(newEmployee.name);
    });
});
