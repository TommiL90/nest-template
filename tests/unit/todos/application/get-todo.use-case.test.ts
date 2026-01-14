import { beforeEach, describe, expect, it } from 'vitest'
import { NotFoundException } from '@nestjs/common'
import { GetTodoUseCase } from '@/todos/application/use-cases/get-todo.use-case'
import { Todo } from '@/todos/domain/entities/todo.entity'
import { InMemoryTodoRepository } from '../../../repositories/todos/in-memory-todo.repository'

let inMemoryTodoRepository: InMemoryTodoRepository
let sut: GetTodoUseCase

describe('Get Todo', () => {
  beforeEach(() => {
    inMemoryTodoRepository = new InMemoryTodoRepository()
    sut = new GetTodoUseCase(inMemoryTodoRepository)
  })

  it('should be able to get a todo by id', async () => {
    const todo = Todo.create({ title: 'Test Todo' })
    inMemoryTodoRepository.items.push(todo)

    const result = await sut.execute(todo.id.toString())

    expect(result).toBeInstanceOf(Todo)
    expect(result.id.toString()).toBe(todo.id.toString())
    expect(result.title).toBe('Test Todo')
    expect(result).toEqual(todo)
  })

  it('should throw NotFoundException when todo does not exist', async () => {
    await expect(sut.execute('non-existent-id')).rejects.toThrow(
      NotFoundException,
    )
    await expect(sut.execute('non-existent-id')).rejects.toThrow(
      'Todo with ID "non-existent-id" not found',
    )
  })

  it('should return the correct todo when multiple todos exist', async () => {
    const todo1 = Todo.create({ title: 'Todo 1' })
    const todo2 = Todo.create({ title: 'Todo 2' })
    const todo3 = Todo.create({ title: 'Todo 3' })

    inMemoryTodoRepository.items.push(todo1, todo2, todo3)

    const result = await sut.execute(todo2.id.toString())

    expect(result).toEqual(todo2)
    expect(result.title).toBe('Todo 2')
  })
})
