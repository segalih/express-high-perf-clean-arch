import { Model, DataTypes } from 'sequelize';
import { sequelize } from '@/infrastructure/database/connection';

export class DocumentModel extends Model {
    public id!: number;
    public filename!: string;
    public path!: string;
    public mimetype!: string;
    public employeeId!: number;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;
}

DocumentModel.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        filename: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        path: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        mimetype: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        employeeId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: 'Employees',
                key: 'id',
            },
            onUpdate: 'CASCADE',
            onDelete: 'CASCADE',
        },
    },
    {
        sequelize,
        tableName: 'Documents',
    }
);
