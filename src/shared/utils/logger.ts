import pino from 'pino';
import path from 'path';
import fs from 'fs';

const logDir = path.join(process.cwd(), 'logs');
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

const currentDate = new Date().toISOString().split('T')[0];

const transport = pino.transport({
    targets: [
        {
            target: 'pino-pretty',
            level: process.env.LOG_LEVEL || 'info',
            options: { colorize: true }
        },
        {
            target: 'pino/file',
            level: 'info',
            options: { destination: path.join(logDir, `${currentDate}-info.log`) }
        },
        {
            target: 'pino/file',
            level: 'error',
            options: { destination: path.join(logDir, `${currentDate}-error.log`) }
        }
    ]
});

const logger = pino(transport);

export default logger;
