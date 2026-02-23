import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common'
import type { FastifyReply } from 'fastify'
import { DomainRuleViolationError } from '@/shared/domain/errors/domain-rule-violation.error'

@Catch(DomainRuleViolationError)
export class DomainRuleViolationFilter
  implements ExceptionFilter<DomainRuleViolationError>
{
  catch(exception: DomainRuleViolationError, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<FastifyReply>()

    return response.status(HttpStatus.BAD_REQUEST).send({
      statusCode: HttpStatus.BAD_REQUEST,
      message: exception.message,
      error: 'Bad Request',
    })
  }
}
