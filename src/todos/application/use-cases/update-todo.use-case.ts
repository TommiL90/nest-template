import { Inject, Injectable } from '@nestjs/common'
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

    if (updateTodoDto.title !== undefined) {
      todo.updateTitle(updateTodoDto.title)
    }
    if (updateTodoDto.description !== undefined) {
      todo.updateDescription(updateTodoDto.description)
    }
    if (updateTodoDto.isCompleted !== undefined) {
      todo.updateCompletionStatus(updateTodoDto.isCompleted)
    }

    return await this.todoRepository.update(id, todo)
  }
}
