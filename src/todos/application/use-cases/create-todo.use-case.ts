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
    const todo = Todo.create({
      title: createTodoDto.title,
      description: createTodoDto.description,
      isCompleted: false,
      createdAt: new Date(),
    })
    return await this.todoRepository.save(todo)
  }
}
