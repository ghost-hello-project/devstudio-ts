import 'source-map-support/register.js'

import { NestFactory } from '@nestjs/core'
import { AppModule } from '@/app.module'

import 'winston-daily-rotate-file'

async function bootstrap() {
    const app = await NestFactory.create(AppModule)
    await app.listen(process.env.PORT ?? 3000)
}

bootstrap().catch((err) => {
    console.error('Application failed to start:', err)
    process.exit(1)
})
