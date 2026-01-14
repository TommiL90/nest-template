import { Injectable } from '@nestjs/common'
import { Todo } from '../../domain/entities/todo.entity'
import { ITodoRepository } from '../../domain/repositories/todo.repository.interface'

@Injectable()
export class InMemoryTodoRepository implements ITodoRepository {
  private todos: Todo[] = []

  async findAll(): Promise<Todo[]> {
    return this.todos
  }

  async findOne(id: string): Promise<Todo | null> {
    return this.todos.find((t) => t.id === id) || null
  }

  async save(todo: Todo): Promise<Todo> {
    this.todos.push(todo)
    return todo
  }

  async update(id: string, updateData: Partial<Todo>): Promise<Todo> {
    const index = this.todos.findIndex((t) => t.id === id)
    this.todos[index] = { ...this.todos[index], ...updateData }
    return this.todos[index]
  }

  async delete(id: string): Promise<void> {
    this.todos = this.todos.filter((t) => t.id !== id)
  }
}
