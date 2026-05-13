import { ToolModule } from '@/module/tool/tool.module'
import { Global, Logger, Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

@Global()
@Module({
    imports: [
        ToolModule,
        ConfigModule.forRoot({
            isGlobal: true,
        }),
    ],
    controllers: [],
    providers: [Logger],
    exports: [Logger],
})
export class AppModule {}
