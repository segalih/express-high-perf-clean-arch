import documentRepository from '@/infrastructure/repositories/DocumentRepository';
import employeeRepository from '@/infrastructure/repositories/EmployeeRepository';
import { AppError } from '@/shared/errors/AppError';

class UploadEmployeeDocumentUseCase {
    async execute(employeeId: string | number, fileData: { filename: string, path: string, mimetype: string }) {
        const employee = await employeeRepository.findById(employeeId);
        if (!employee) {
            throw new AppError('Employee not found', 404);
        }

        const document = await documentRepository.create({
            ...fileData,
            employeeId: Number(employeeId)
        });

        return document;
    }
}

export default new UploadEmployeeDocumentUseCase();
