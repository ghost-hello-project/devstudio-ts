import { Injectable, NestMiddleware } from '@nestjs/common'
import { Request, Response } from 'express'
import { v4 as uuidv4 } from 'uuid'

@Injectable()
export class TraceIdMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: () => void): void {
        // 从请求头获取 traceId
        let traceId = req.headers['x-trace-id'] as string

        // 不存在则生成（8位）
        if (!traceId) {
            traceId = uuidv4().replace(/-/g, '').slice(0, 8)
        }

        // ✅ 类型安全赋值（因为我们扩展了 Request）
        req.id = traceId

        // ✅ 设置响应头
        res.setHeader('X-Trace-Id', traceId)

        next()
    }
}
