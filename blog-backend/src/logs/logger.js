// logger.js
const winston = require('winston');

const { combine, timestamp, errors, json, colorize, printf } = winston.format;

const isProduction = process.env.NODE_ENV === 'production';

const devFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} [${level}]: ${stack || message}`;
});

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',

  format: combine(
    errors({ stack: true }),
    timestamp(),
    json()
  ),

  defaultMeta: {
    service: 'my-node-app',
  },

  transports: [
    new winston.transports.File({
      filename: './src/logs/error.log',
      level: 'error',
    }),

    new winston.transports.File({
      filename: './src/logs/combined.log',
    }),
  ],

  exceptionHandlers: [
    new winston.transports.File({
      filename: './src/logs/exceptions.log',
    }),
  ],

  rejectionHandlers: [
    new winston.transports.File({
      filename: './src/logs/rejections.log',
    }),
  ],
});

// Console transport
logger.add(
  new winston.transports.Console({
    format: isProduction
      ? combine(timestamp(), json())
      : combine(
        colorize(),
        timestamp(),
        errors({ stack: true }),
        devFormat
      ),
  })
);

module.exports = logger;