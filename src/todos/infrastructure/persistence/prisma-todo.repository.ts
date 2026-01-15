import { Injectable } from '@nestjs/common'
import { TodoCreateInput, TodoModel } from 'generated/prisma/models'
import { UniqueEntityId } from '@/shared/domain/value-objects/unique-entity-id'
import { PrismaService } from '@/shared/infrastructure/prisma/prisma.service'
import { Todo } from '@/todos/domain/entities/todo.entity'
import { ITodoRepository } from '@/todos/domain/repositories/todo.repository.interface'

@Injectable()
export class PrismaTodoRepository implements ITodoRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Todo[]> {
    const todos = await this.prisma.client.todo.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return todos.map((todo) => this.toDomain(todo))
  }

  async findOne(id: string): Promise<Todo | null> {
    const todo = await this.prisma.client.todo.findUnique({
      where: { id },
    })
    return todo ? this.toDomain(todo) : null
  }

  async save(todo: Todo): Promise<Todo> {
    const data = this.toPersistence(todo)
    const saved = await this.prisma.client.todo.upsert({
      where: { id: todo.id.toValue() },
      create: data,
      update: data,
    })
    return this.toDomain(saved)
  }

  async update(id: string, todo: Todo): Promise<Todo> {
    const data = this.toPersistence(todo)
    const updated = await this.prisma.client.todo.update({
      where: { id },
      data,
    })
    return this.toDomain(updated)
  }

  async delete(id: string): Promise<void> {
    await this.prisma.client.todo.delete({
      where: { id },
    })
  }

  private toDomain(prismaTodo: TodoModel): Todo {
    return Todo.create(
      {
        title: prismaTodo.title,
        description: prismaTodo.description ?? undefined,
        isCompleted: prismaTodo.isCompleted,
        createdAt: prismaTodo.createdAt,
        updatedAt: prismaTodo.updatedAt ?? undefined,
      },
      new UniqueEntityId(prismaTodo.id),
    )
  }

  private toPersistence(todo: Todo): TodoCreateInput {
    return {
      id: todo.id.toValue(),
      title: todo.title,
      description: todo.description ?? null,
      isCompleted: todo.isCompleted,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
    }
  }
}
