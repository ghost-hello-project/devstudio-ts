import * as winston from 'winston'
import 'winston-daily-rotate-file'
import * as path from 'path'

/**
 * 日志格式
 */
const jsonFormat = winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS A' }),
    winston.format.errors({ stack: true }),
    winston.format.json(),
)

/**
 * 获取真实 TS 文件名 + 行号
 */
function getCallerPosition(): { fileName: string; lineNumber: string } {
    const stack = new Error().stack?.split('\n') ?? []

    for (const line of stack) {
        if (
            !line.includes('node:') &&
            !line.includes('logger') &&
            !line.includes('Winston') &&
            !line.includes('NestFactory') &&
            line.includes(':')
        ) {
            try {
                const match = line.match(/\s+at\s+(.+):(\d+):(\d+)/)
                if (match) {
                    const file = match[1]
                    const lineNum = match[2]
                    const fileName = path.basename(file).replace(/\.js$/, '.ts')
                    return { fileName, lineNumber: lineNum }
                }
            } catch {
                // empty
            }
        }
    }
    return { fileName: 'unknown', lineNumber: '?' }
}

/**
 * 创建 logger
 */
const logger = winston.createLogger({
    level: 'debug',
    transports: [
        new winston.transports.Console({ format: jsonFormat }),
        new winston.transports.DailyRotateFile({
            dirname: 'logs',
            filename: 'app-%DATE%.log',
            datePattern: 'YYYY-MM-DD',
            maxSize: '20m',
            maxFiles: '14d',
            format: jsonFormat,
        }),
    ],
})

const levels = ['debug', 'info', 'warn', 'error'] as const

/**
 * 替换原方法
 */
levels.forEach((level) => {
    const original = logger[level]

    logger[level] = function (message: unknown, meta?: Record<string, unknown>): winston.Logger {
        const pos = getCallerPosition()
        const extra = {
            fileName: pos.fileName,
            line: pos.lineNumber,
            caller: `${pos.fileName}:${pos.lineNumber}`,
        }

        if (typeof message === 'object' && message !== null) {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-return
            return original.call(this, { ...message, ...extra })
        }

        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        return original.call(this, message, { ...extra, ...meta })
    }
})

export default logger
