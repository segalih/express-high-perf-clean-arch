import { Request, Response, NextFunction } from 'express';
import createEmployeeUseCase from '@/application/use-cases/employees/CreateEmployeeUseCase';
import listEmployeesUseCase from '@/application/use-cases/employees/ListEmployeesUseCase';
import getEmployeeDetailUseCase from '@/application/use-cases/employees/GetEmployeeDetailUseCase';
import updateEmployeeUseCase from '@/application/use-cases/employees/UpdateEmployeeUseCase';
import deleteEmployeeUseCase from '@/application/use-cases/employees/DeleteEmployeeUseCase';
import uploadEmployeeDocumentUseCase from '@/application/use-cases/employees/UploadEmployeeDocumentUseCase';
import { sendResponse } from '@/shared/utils/response';

class EmployeeController {
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const employee = await createEmployeeUseCase.execute(req.body);
            return sendResponse(res, 201, { data: { employee } }, 'Employee created successfully');
        } catch (error) {
            next(error);
        }
    }

    async uploadDocument(req: Request, res: Response, next: NextFunction) {
        try {
            if (!req.file) {
                return sendResponse(res, 400, { data: null }, 'Please upload a file');
            }

            const document = await uploadEmployeeDocumentUseCase.execute(req.params.id as string, {
                filename: req.file.filename,
                path: req.file.path,
                mimetype: req.file.mimetype,
            });

            return sendResponse(res, 201, { data: { document } }, 'Document uploaded successfully');
        } catch (error) {
            next(error);
        }
    }

    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const result = await listEmployeesUseCase.execute(req.query);
            return sendResponse(res, 200, result, 'Employees retrieved successfully');
        } catch (error) {
            next(error);
        }
    }

    async getOne(req: Request, res: Response, next: NextFunction) {
        try {
            const employee = await getEmployeeDetailUseCase.execute(req.params.id as string);
            return sendResponse(res, 200, { data: { employee } }, 'Employee retrieved successfully');
        } catch (error) {
            next(error);
        }
    }

    async update(req: Request, res: Response, next: NextFunction) {
        try {
            const employee = await updateEmployeeUseCase.execute(req.params.id as string, req.body);
            return sendResponse(res, 200, { data: { employee } }, 'Employee updated successfully');
        } catch (error) {
            next(error);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            await deleteEmployeeUseCase.execute(req.params.id as string);
            return sendResponse(res, 204, { data: null }, 'Employee deleted successfully');
        } catch (error) {
            next(error);
        }
    }
}

export default new EmployeeController();
