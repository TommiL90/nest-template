import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { Todo } from '../../domain/entities/todo.entity'
import { ITodoRepository } from '../../domain/repositories/todo.repository.interface'

@Injectable()
export class GetTodoUseCase {
  constructor(
    @Inject(ITodoRepository)
    private readonly todoRepository: ITodoRepository,
  ) {}

  async execute(id: string): Promise<Todo> {
    const todo = await this.todoRepository.findOne(id)
    if (!todo) {
      throw new NotFoundException(`Todo with ID "${id}" not found`)
    }
    return todo
  }
}
