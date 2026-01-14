import { beforeEach, describe, expect, it } from 'vitest'
import { GetTodosUseCase } from '@/todos/application/use-cases/get-todos.use-case'
import { Todo } from '@/todos/domain/entities/todo.entity'
import { InMemoryTodoRepository } from '../../../repositories/todos/in-memory-todo.repository'

let inMemoryTodoRepository: InMemoryTodoRepository
let sut: GetTodosUseCase

describe('Get Todos', () => {
  beforeEach(() => {
    inMemoryTodoRepository = new InMemoryTodoRepository()
    sut = new GetTodosUseCase(inMemoryTodoRepository)
  })

  it('should be able to get all todos', async () => {
    const todo1 = Todo.create({ title: 'Todo 1' })
    const todo2 = Todo.create({ title: 'Todo 2' })

    inMemoryTodoRepository.items.push(todo1, todo2)

    const result = await sut.execute()

    expect(result).toHaveLength(2)
    expect(result).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ title: 'Todo 1' }),
        expect.objectContaining({ title: 'Todo 2' }),
      ]),
    )
  })

  it('should return empty array when no todos exist', async () => {
    const result = await sut.execute()

    expect(result).toHaveLength(0)
    expect(result).toEqual([])
  })

  it('should return todos in the order they were saved', async () => {
    const todo1 = Todo.create({ title: 'First Todo' })
    const todo2 = Todo.create({ title: 'Second Todo' })
    const todo3 = Todo.create({ title: 'Third Todo' })

    inMemoryTodoRepository.items.push(todo1, todo2, todo3)

    const result = await sut.execute()

    expect(result).toHaveLength(3)
    expect(result[0].title).toBe('First Todo')
    expect(result[1].title).toBe('Second Todo')
    expect(result[2].title).toBe('Third Todo')
  })
})
