import { beforeEach, describe, expect, it } from 'vitest'
import { UpdateTodoUseCase } from '@/todos/application/use-cases/update-todo.use-case'
import { GetTodoUseCase } from '@/todos/application/use-cases/get-todo.use-case'
import { Todo } from '@/todos/domain/entities/todo.entity'
import { InMemoryTodoRepository } from '../../../repositories/todos/in-memory-todo.repository'

let inMemoryTodoRepository: InMemoryTodoRepository
let getTodoUseCase: GetTodoUseCase
let sut: UpdateTodoUseCase

describe('Update Todo', () => {
  beforeEach(() => {
    inMemoryTodoRepository = new InMemoryTodoRepository()
    getTodoUseCase = new GetTodoUseCase(inMemoryTodoRepository)
    sut = new UpdateTodoUseCase(inMemoryTodoRepository, getTodoUseCase)
  })

  it('should be able to update a todo title', async () => {
    const todo = Todo.create({ title: 'Original Title' })
    inMemoryTodoRepository.items.push(todo)

    const result = await sut.execute(todo.id.toString(), {
      title: 'Updated Title',
    })

    expect(result.title).toBe('Updated Title')
    expect(inMemoryTodoRepository.items[0].title).toBe('Updated Title')
    expect(result.updatedAt).toBeDefined()
  })

  it('should be able to update a todo description', async () => {
    const todo = Todo.create({ title: 'Test Todo' })
    inMemoryTodoRepository.items.push(todo)

    const result = await sut.execute(todo.id.toString(), {
      description: 'Updated Description',
    })

    expect(result.description).toBe('Updated Description')
    expect(inMemoryTodoRepository.items[0].description).toBe(
      'Updated Description',
    )
  })

  it('should be able to update todo isCompleted', async () => {
    const todo = Todo.create({ title: 'Test Todo', isCompleted: false })
    inMemoryTodoRepository.items.push(todo)

    const result = await sut.execute(todo.id.toString(), {
      isCompleted: true,
    })

    expect(result.isCompleted).toBe(true)
    expect(inMemoryTodoRepository.items[0].isCompleted).toBe(true)
  })

  it('should be able to update multiple fields', async () => {
    const todo = Todo.create({ title: 'Original Title' })
    inMemoryTodoRepository.items.push(todo)

    const result = await sut.execute(todo.id.toString(), {
      title: 'New Title',
      description: 'New Description',
      isCompleted: true,
    })

    expect(result.title).toBe('New Title')
    expect(result.description).toBe('New Description')
    expect(result.isCompleted).toBe(true)
    expect(inMemoryTodoRepository.items[0]).toEqual(result)
  })

  it('should persist updated todo in repository', async () => {
    const todo = Todo.create({ title: 'Original Title' })
    inMemoryTodoRepository.items.push(todo)

    const result = await sut.execute(todo.id.toString(), {
      title: 'Updated Title',
    })

    expect(inMemoryTodoRepository.items).toHaveLength(1)
    expect(inMemoryTodoRepository.items[0]).toEqual(result)
    expect(inMemoryTodoRepository.items[0].title).toBe('Updated Title')
  })

  it('should allow reopening and editing in the same update', async () => {
    const todo = Todo.create({ title: 'Original Title', isCompleted: true })
    inMemoryTodoRepository.items.push(todo)

    const result = await sut.execute(todo.id.toString(), {
      title: 'New Title',
      isCompleted: false,
    })

    expect(result.isCompleted).toBe(false)
    expect(result.title).toBe('New Title')
    expect(inMemoryTodoRepository.items[0].isCompleted).toBe(false)
  })
})
