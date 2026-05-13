import 'source-map-support/register.js'

import { NestFactory } from '@nestjs/core'
import { AppModule } from '@/app.module'
import { WinstonModule } from 'nest-winston'

import 'winston-daily-rotate-file'
import logger from '@/framework/lib/logger'

async function bootstrap() {
    const app = await NestFactory.create(AppModule, {
        // logger: ['debug', 'log', 'warn', 'error'],
        logger: WinstonModule.createLogger({
            instance: logger,
        }),
    })
    await app.listen(process.env.PORT ?? 3000)
}

bootstrap().catch((err) => {
    console.error('Application failed to start:', err)
    process.exit(1)
})
