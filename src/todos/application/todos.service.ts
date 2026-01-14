import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { Todo } from '../domain/entities/todo.entity'
import { ITodoRepository } from '../domain/repositories/todo.repository.interface'
import { CreateTodoDto } from '../dto/create-todo.dto'
import { UpdateTodoDto } from '../dto/update-todo.dto'

@Injectable()
export class TodosService {
  constructor(
    @Inject(ITodoRepository)
    private readonly todoRepository: ITodoRepository,
  ) {}

  async findAll(): Promise<Todo[]> {
    return await this.todoRepository.findAll()
  }

  async findOne(id: string): Promise<Todo> {
    const todo = await this.todoRepository.findOne(id)
    if (!todo) {
      throw new NotFoundException(`Todo with ID "${id}" not found`)
    }
    return todo
  }

  async create(createTodoDto: CreateTodoDto): Promise<Todo> {
    const todo = new Todo(
      Math.random().toString(36).substring(2, 9),
      createTodoDto.title,
      createTodoDto.description,
      false,
      new Date(),
    )
    return await this.todoRepository.save(todo)
  }

  async update(id: string, updateTodoDto: UpdateTodoDto): Promise<Todo> {
    await this.findOne(id)
    return await this.todoRepository.update(id, updateTodoDto)
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id)
    await this.todoRepository.delete(id)
  }
}
