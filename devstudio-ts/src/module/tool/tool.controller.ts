import { Controller, Get } from '@nestjs/common'
import { Logger } from 'nestjs-pino'

@Controller()
export class ToolController {
    constructor(private readonly logger: Logger) {}

    @Get()
    getHello(): string {
        this.logger.log('tool hello')
        this.logger.debug('tool hello')
        return 'tool hello'
    }
}
