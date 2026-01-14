import { Inject, Injectable } from '@nestjs/common'
import { ITodoRepository } from '../../domain/repositories/todo.repository.interface'
import { GetTodoUseCase } from './get-todo.use-case'

@Injectable()
export class DeleteTodoUseCase {
  constructor(
    @Inject(ITodoRepository)
    private readonly todoRepository: ITodoRepository,
    private readonly getTodoUseCase: GetTodoUseCase,
  ) {}

  async execute(id: string): Promise<void> {
    await this.getTodoUseCase.execute(id)
    await this.todoRepository.delete(id)
  }
}
