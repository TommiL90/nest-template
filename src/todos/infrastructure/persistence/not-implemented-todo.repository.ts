import { Injectable } from '@nestjs/common'
import { Todo } from '../../domain/entities/todo.entity'
import { ITodoRepository } from '../../domain/repositories/todo.repository.interface'

@Injectable()
export class NotImplementedTodoRepository implements ITodoRepository {
  private createError(methodName: string) {
    return new Error(
      `Todo repository is not configured (called ${methodName}). Bind ITodoRepository to a real implementation in TodosModule.`,
    )
  }

  async findAll(): Promise<Todo[]> {
    throw this.createError('findAll')
  }

  async findOne(_id: string): Promise<Todo | null> {
    throw this.createError('findOne')
  }

  async save(_todo: Todo): Promise<Todo> {
    throw this.createError('save')
  }

  async update(_id: string, _todo: Todo): Promise<Todo> {
    throw this.createError('update')
  }

  async delete(_id: string): Promise<void> {
    throw this.createError('delete')
  }
}
