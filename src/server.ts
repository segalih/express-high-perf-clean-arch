import cluster from 'cluster';
import os from 'os';
import app from './app';
import { sequelize } from '@/infrastructure/database';
import logger from '@/shared/utils/logger';
import { config } from '@/shared/config';

const PORT = config.port;

if (config.useClustering && (cluster as any).isMaster) {
    const numCPUs = os.cpus().length;
    logger.info(`Master ${process.pid} is running (Clustering: ${config.useClustering})`);

    // Fork workers.
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
        logger.warn(`worker ${worker.process.pid} died`);
        cluster.fork(); // Replace the dead worker
    });
} else {
    // Workers can share any TCP connection
    // In this case it is an HTTP server
    sequelize.authenticate()
        .then(() => {
            logger.info('Database connection has been established successfully.');
            app.listen(PORT, () => {
                const mode = config.useClustering ? `Worker ${process.pid}` : 'Single process';
                logger.info(`${mode} started and listening on port ${PORT}`);
            });
        })
        .catch((err: any) => {
            logger.error('Unable to connect to the database:', err);
            process.exit(1);
        });
}

