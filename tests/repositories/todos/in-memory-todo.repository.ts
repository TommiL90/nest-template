import { Injectable } from '@nestjs/common'
import { Todo } from '@/todos/domain/entities/todo.entity'
import { ITodoRepository } from '@/todos/domain/repositories/todo.repository.interface'

@Injectable()
export class InMemoryTodoRepository implements ITodoRepository {
  public items: Todo[] = []

  async findAll(): Promise<Todo[]> {
    return this.items
  }

  async findOne(id: string): Promise<Todo | null> {
    return this.items.find((t) => t.id.toValue() === id) || null
  }

  async save(todo: Todo): Promise<Todo> {
    const index = this.items.findIndex((item) => item.id.equals(todo.id))

    if (index === -1) {
      this.items.push(todo)
    } else {
      this.items[index] = todo
    }

    return todo
  }

  async update(id: string, todo: Todo): Promise<Todo> {
    const index = this.items.findIndex((item) => item.id.toValue() === id)

    if (index === -1) {
      this.items.push(todo)
    } else {
      this.items[index] = todo
    }

    return todo
  }

  async delete(id: string): Promise<void> {
    const index = this.items.findIndex((item) => item.id.toValue() === id)

    if (index !== -1) {
      this.items.splice(index, 1)
    }
  }
}
