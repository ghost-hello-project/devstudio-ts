import { ToolController } from '@/module/tool/tool.controller'
import { Module } from '@nestjs/common'

@Module({
    controllers: [ToolController],
})
export class ToolModule {}
