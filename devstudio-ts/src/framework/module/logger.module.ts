import { Module } from '@nestjs/common'
import { LoggerModule } from 'nestjs-pino'
import { IncomingMessage } from 'node:http'

interface TraceRequest extends IncomingMessage {
    id: string
}

@Module({
    imports: [
        LoggerModule.forRoot({
            pinoHttp: {
                level: 'debug', // 正确位置
                timestamp: () => {
                    const d = new Date()
                    const Y = d.getFullYear()
                    const M = String(d.getMonth() + 1).padStart(2, '0')
                    const D = String(d.getDate()).padStart(2, '0')
                    const H = String(d.getHours()).padStart(2, '0')
                    const m = String(d.getMinutes()).padStart(2, '0')
                    const s = String(d.getSeconds()).padStart(2, '0')
                    const S = String(d.getMilliseconds()).padStart(3, '0')
                    return `,"time":"${Y}-${M}-${D} ${H}:${m}:${s}.${S}"`
                },
                customProps: (req: IncomingMessage) => {
                    const traceReq = req as TraceRequest
                    return { traceId: traceReq.id ?? 'no-trace-id' }
                },
                autoLogging: false,
                serializers: { req: () => undefined, res: () => undefined },
                transport: {
                    targets: [
                        // 控制台输出（强制最低级别 debug）
                        {
                            target: 'pino/file',
                            options: { destination: 1 },
                            level: 'debug',
                        },
                        // 文件输出（强制最低级别 debug + 切割）
                        {
                            target: 'pino-roll',
                            options: {
                                file: 'logs/app.log',
                                frequency: 'daily',
                                size: '20M',
                                maxFiles: 14,
                                mkdir: true,
                            },
                            level: 'debug',
                        },
                    ],
                },
            },
        }),
    ],
    exports: [LoggerModule],
})
export class LoggerConfigModule {}
