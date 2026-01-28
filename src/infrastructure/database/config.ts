import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
    path: path.join(__dirname, `../../../.env.${process.env.NODE_ENV || 'development'}`)
});

interface DBConfig {
    username?: string;
    password?: string;
    database?: string;
    host?: string;
    dialect?: 'mysql' | 'postgres' | 'sqlite' | 'mariadb' | 'mssql';
    logging?: boolean | ((sql: string, timing?: number) => void);
    pool?: {
        max: number;
        min: number;
        acquire: number;
        idle: number;
    };
}

const config: { [key: string]: DBConfig } = {
    development: {
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false
    },
    qa: {
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false
    },
    production: {
        username: process.env.DB_USER,
        password: process.env.DB_PASS,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        dialect: 'mysql',
        logging: false,
        pool: {
            max: 20,
            min: 5,
            acquire: 30000,
            idle: 10000
        }
    }
};

export default config;
