import { BadRequestException, Inject, Injectable } from '@nestjs/common'
import { DomainRuleViolationError } from '@/shared/domain/errors/domain-rule-violation.error'
import { Todo } from '../../domain/entities/todo.entity'
import { ITodoRepository } from '../../domain/repositories/todo.repository.interface'
import { UpdateTodoDto } from '../../dto/update-todo.dto'
import { GetTodoUseCase } from './get-todo.use-case'

@Injectable()
export class UpdateTodoUseCase {
  constructor(
    @Inject(ITodoRepository)
    private readonly todoRepository: ITodoRepository,
    private readonly getTodoUseCase: GetTodoUseCase,
  ) {}

  async execute(id: string, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.getTodoUseCase.execute(id)

    try {
      todo.update(
        updateTodoDto.title,
        updateTodoDto.description,
        updateTodoDto.isCompleted,
      )
    } catch (err) {
      if (err instanceof DomainRuleViolationError) {
        throw new BadRequestException(err.message)
      }
      throw err
    }

    return await this.todoRepository.update(id, todo)
  }
}
