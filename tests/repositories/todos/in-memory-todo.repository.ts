import { Injectable } from '@nestjs/common'
import { Todo } from '@/todos/domain/entities/todo.entity'
import { ITodoRepository } from '@/todos/domain/repositories/todo.repository.interface'

@Injectable()
export class InMemoryTodoRepository implements ITodoRepository {
  private todos: Todo[] = []

  async findAll(): Promise<Todo[]> {
    return this.todos
  }

  async findOne(id: string): Promise<Todo | null> {
    return this.todos.find((t) => t.id.toValue() === id) || null
  }

  async save(todo: Todo): Promise<Todo> {
    this.todos.push(todo)
    return todo
  }

  async update(id: string, todo: Todo): Promise<Todo> {
    const index = this.todos.findIndex((t) => t.id.toValue() === id)
    this.todos[index] = todo
    return todo
  }

  async delete(id: string): Promise<void> {
    this.todos = this.todos.filter((t) => t.id.toValue() !== id)
  }
}
