import { Inject, Injectable } from '@nestjs/common'
import { Todo } from '../../domain/entities/todo.entity'
import { ITodoRepository } from '../../domain/repositories/todo.repository.interface'

@Injectable()
export class GetTodosUseCase {
  constructor(
    @Inject(ITodoRepository)
    private readonly todoRepository: ITodoRepository,
  ) {}

  async execute(): Promise<Todo[]> {
    return await this.todoRepository.findAll()
  }
}
