import { Sequelize, Options } from 'sequelize';
import configs from './config';
import logger from '@/shared/utils/logger';

const env = process.env.NODE_ENV || 'development';
const config = (configs as any)[env];

const sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    {
        ...config,
        logging: (msg: string) => logger.debug(msg)
    }
);

export default sequelize;
export { sequelize };
