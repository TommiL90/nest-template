import { Inject, Injectable } from '@nestjs/common'
import { Todo } from '../../domain/entities/todo.entity'
import { ITodoRepository } from '../../domain/repositories/todo.repository.interface'
import { CreateTodoDto } from '../../dto/create-todo.dto'

@Injectable()
export class CreateTodoUseCase {
  constructor(
    @Inject(ITodoRepository)
    private readonly todoRepository: ITodoRepository,
  ) {}

  async execute(createTodoDto: CreateTodoDto): Promise<Todo> {
    const todo = new Todo(
      Math.random().toString(36).substring(2, 9),
      createTodoDto.title,
      createTodoDto.description,
      false,
      new Date(),
    )
    return await this.todoRepository.save(todo)
  }
}
