import employeeRepository from '@/infrastructure/repositories/EmployeeRepository';
import { AppError } from '@/shared/errors/AppError';

class CreateEmployeeUseCase {
    async execute(data: any) {
        const existingEmployee = await employeeRepository.findByEmail(data.email);
        if (existingEmployee) {
            throw new AppError('Employee with this email already exists', 400);
        }

        return await employeeRepository.create(data);
    }
}

export default new CreateEmployeeUseCase();
