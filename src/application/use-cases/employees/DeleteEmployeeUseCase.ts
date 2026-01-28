import employeeRepository from '@/infrastructure/repositories/EmployeeRepository';
import { AppError } from '@/shared/errors/AppError';

class DeleteEmployeeUseCase {
    async execute(id: string | number) {
        const employee = await employeeRepository.findById(id);
        if (!employee) {
            throw new AppError('Employee not found', 404);
        }

        return await employeeRepository.delete(id);
    }
}

export default new DeleteEmployeeUseCase();
