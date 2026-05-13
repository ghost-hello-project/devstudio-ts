import { ToolModule } from '@/module/tool/tool.module'
import { Global, MiddlewareConsumer, Module, NestModule } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { TraceIdMiddleware } from '@/framework/middleware/traceid.middleware'
import { LoggerConfigModule } from '@/framework/module/logger.module'
import { Logger } from 'nestjs-pino'
@Global()
@Module({
    imports: [
        ToolModule,
        LoggerConfigModule,
        ConfigModule.forRoot({
            isGlobal: true,
        }),
    ],
    controllers: [],
    providers: [Logger],
    exports: [Logger],
})
export class AppModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(TraceIdMiddleware).forRoutes('*')
    }
}
