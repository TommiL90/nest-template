import { Todo } from '../entities/todo.entity'

export interface ITodoRepository {
  findAll(): Promise<Todo[]>
  findOne(id: string): Promise<Todo | null>
  save(todo: Todo): Promise<Todo>
  update(id: string, todo: Partial<Todo>): Promise<Todo>
  delete(id: string): Promise<void>
}

export const ITodoRepository = Symbol('ITodoRepository')
