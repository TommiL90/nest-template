import { beforeEach, describe, expect, it } from 'vitest'
import { UniqueEntityId } from '@/shared/domain/value-objects/unique-entity-id'
import { CreateTodoUseCase } from '@/todos/application/use-cases/create-todo.use-case'
import { Todo } from '@/todos/domain/entities/todo.entity'
import { InMemoryTodoRepository } from '../../../repositories/todos/in-memory-todo.repository'

let inMemoryTodoRepository: InMemoryTodoRepository
let sut: CreateTodoUseCase

describe('Create Todo', () => {
  beforeEach(() => {
    inMemoryTodoRepository = new InMemoryTodoRepository()
    sut = new CreateTodoUseCase(inMemoryTodoRepository)
  })

  it('should be able to create a todo', async () => {
    const result = await sut.execute({
      title: 'Test Todo',
      description: 'Test Description',
    })

    expect(result).toBeInstanceOf(Todo)
    expect(result.title).toBe('Test Todo')
    expect(result.description).toBe('Test Description')
    expect(result.isCompleted).toBe(false)
    expect(inMemoryTodoRepository.items).toHaveLength(1)
    expect(inMemoryTodoRepository.items[0]).toEqual(result)
    expect(inMemoryTodoRepository.items[0].id).toBeInstanceOf(UniqueEntityId)
  })

  it('should be able to create a todo without description', async () => {
    const result = await sut.execute({
      title: 'Test Todo',
    })

    expect(result.title).toBe('Test Todo')
    expect(result.description).toBeUndefined()
    expect(result.isCompleted).toBe(false)
    expect(inMemoryTodoRepository.items).toHaveLength(1)
    expect(inMemoryTodoRepository.items[0]).toEqual(result)
    expect(inMemoryTodoRepository.items[0].id).toBeInstanceOf(UniqueEntityId)
  })

  it('should persist todo when creating a new todo', async () => {
    const result = await sut.execute({
      title: 'Test Todo',
      description: 'Test Description',
    })

    expect(inMemoryTodoRepository.items).toHaveLength(1)
    expect(inMemoryTodoRepository.items[0]).toEqual(result)
    expect(inMemoryTodoRepository.items[0]).toEqual(
      expect.objectContaining({
        title: 'Test Todo',
        description: 'Test Description',
        isCompleted: false,
      }),
    )
    expect(inMemoryTodoRepository.items[0].id).toBeInstanceOf(UniqueEntityId)
  })
})
