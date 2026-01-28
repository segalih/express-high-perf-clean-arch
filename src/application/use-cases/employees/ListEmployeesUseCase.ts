import employeeRepository from '@/infrastructure/repositories/EmployeeRepository';

class ListEmployeesUseCase {
    async execute(query: any) {
        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const offset = (page - 1) * limit;
        const search = query.search || '';

        const { rows, count } = await employeeRepository.searchEmployees(search, limit, offset);

        return {
            employees: rows,
            pagination: {
                total: count,
                page,
                limit,
                totalPages: Math.ceil(count / limit),
            },
        };
    }
}

export default new ListEmployeesUseCase();
