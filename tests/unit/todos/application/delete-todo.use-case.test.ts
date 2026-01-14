import { beforeEach, describe, expect, it } from 'vitest'
import { NotFoundException } from '@nestjs/common'
import { DeleteTodoUseCase } from '@/todos/application/use-cases/delete-todo.use-case'
import { GetTodoUseCase } from '@/todos/application/use-cases/get-todo.use-case'
import { Todo } from '@/todos/domain/entities/todo.entity'
import { InMemoryTodoRepository } from '../../../repositories/todos/in-memory-todo.repository'

let inMemoryTodoRepository: InMemoryTodoRepository
let getTodoUseCase: GetTodoUseCase
let sut: DeleteTodoUseCase

describe('Delete Todo', () => {
  beforeEach(() => {
    inMemoryTodoRepository = new InMemoryTodoRepository()
    getTodoUseCase = new GetTodoUseCase(inMemoryTodoRepository)
    sut = new DeleteTodoUseCase(inMemoryTodoRepository, getTodoUseCase)
  })

  it('should be able to delete a todo', async () => {
    const todo = Todo.create({ title: 'Test Todo' })
    inMemoryTodoRepository.items.push(todo)

    await sut.execute(todo.id.toString())

    expect(inMemoryTodoRepository.items).toHaveLength(0)
    const foundTodo = await inMemoryTodoRepository.findOne(todo.id.toString())
    expect(foundTodo).toBeNull()
  })

  it('should throw NotFoundException when todo does not exist', async () => {
    await expect(sut.execute('non-existent-id')).rejects.toThrow(
      NotFoundException,
    )
  })

  it('should not delete other todos', async () => {
    const todo1 = Todo.create({ title: 'Todo 1' })
    const todo2 = Todo.create({ title: 'Todo 2' })
    const todo3 = Todo.create({ title: 'Todo 3' })

    inMemoryTodoRepository.items.push(todo1, todo2, todo3)

    await sut.execute(todo2.id.toString())

    expect(inMemoryTodoRepository.items).toHaveLength(2)
    expect(inMemoryTodoRepository.items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ title: 'Todo 1' }),
        expect.objectContaining({ title: 'Todo 3' }),
      ]),
    )
    expect(inMemoryTodoRepository.items).not.toContainEqual(todo2)
  })
})
