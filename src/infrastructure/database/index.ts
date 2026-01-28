import sequelize from './connection';
import User from './models/User';
import Role from './models/Role';
import Employee from './models/Employee';
import { DocumentModel as Document } from './models/Document';

// Associations
Role.hasMany(User, { foreignKey: 'roleId' });
User.belongsTo(Role, { foreignKey: 'roleId' });

Employee.hasMany(Document, { foreignKey: 'employeeId', as: 'documents' });
Document.belongsTo(Employee, { foreignKey: 'employeeId' });

export {
    sequelize,
    User,
    Role,
    Employee,
    Document
};

