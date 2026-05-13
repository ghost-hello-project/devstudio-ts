import { Controller, Get, Logger } from '@nestjs/common'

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
