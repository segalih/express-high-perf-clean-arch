import employeeRepository from '@/infrastructure/repositories/EmployeeRepository';
import { AppError } from '@/shared/errors/AppError';

class UpdateEmployeeUseCase {
    async execute(id: string | number, data: any) {
        const employee = await employeeRepository.findById(id);
        if (!employee) {
            throw new AppError('Employee not found', 404);
        }

        if (data.email) {
            const existingEmployee = await employeeRepository.findByEmail(data.email);
            if (existingEmployee && existingEmployee.id !== Number(id)) {
                throw new AppError('Employee with this email already exists', 400);
            }
        }

        return await employeeRepository.update(id, data);
    }
}

export default new UpdateEmployeeUseCase();
