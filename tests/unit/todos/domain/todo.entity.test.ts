import { DomainRuleViolationError } from '@/shared/domain/errors/domain-rule-violation.error'
import { UniqueEntityId } from '@/shared/domain/value-objects/unique-entity-id'
import { Todo } from '@/todos/domain/entities/todo.entity'

describe('Todo entity', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('creates a todo with trimmed title and defaults', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-01-01T00:00:00.000Z'))

    const todo = Todo.create({
      title: '  My title  ',
      description: '  My description  ',
    })

    expect(todo.title).toBe('My title')
    expect(todo.description).toBe('My description')
    expect(todo.isCompleted).toBe(false)
    expect(todo.createdAt.toISOString()).toBe('2025-01-01T00:00:00.000Z')
    // updatedAt se establece al crear con el mismo valor que createdAt
    expect(todo.updatedAt).toBeDefined()
    expect(todo.updatedAt?.toISOString()).toBe('2025-01-01T00:00:00.000Z')
  })

  it('accepts an explicit id', () => {
    const id = UniqueEntityId.create('todo-123')
    const todo = Todo.create({ title: 'Title' }, id)
    expect(todo.id.toString()).toBe('todo-123')
  })

  it('throws when creating with an empty title', () => {
    expect(() => Todo.create({ title: '' })).toThrow(
      'Title is required and cannot be empty',
    )
    expect(() => Todo.create({ title: '   ' })).toThrow(
      'Title is required and cannot be empty',
    )
  })

  it('does not update updatedAt when nothing changes', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-01-01T00:00:00.000Z'))

    const todo = Todo.create({ title: 'Title' })
    const initialUpdatedAt = todo.updatedAt
    vi.setSystemTime(new Date('2025-01-01T00:10:00.000Z'))

    todo.update('Title', undefined, undefined)

    // updatedAt no cambia porque no hubo cambios reales
    expect(todo.updatedAt).toBe(initialUpdatedAt)
    expect(todo.updatedAt?.toISOString()).toBe('2025-01-01T00:00:00.000Z')
  })

  it('touches updatedAt when title changes', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-01-01T00:00:00.000Z'))

    const todo = Todo.create({ title: 'Title' })
    vi.setSystemTime(new Date('2025-01-01T00:10:00.000Z'))

    todo.update('  New title  ', undefined, undefined)

    expect(todo.title).toBe('New title')
    expect(todo.updatedAt?.toISOString()).toBe('2025-01-01T00:10:00.000Z')
  })

  it('throws when updating title to empty', () => {
    const todo = Todo.create({ title: 'Title' })

    expect(() => todo.update('   ', undefined, undefined)).toThrow(
      'Title cannot be empty',
    )
  })

  it('prevents editing title/description while completed', () => {
    const todo = Todo.create({ title: 'Title', isCompleted: true })

    expect(() => todo.update('New title', undefined, undefined)).toThrow(
      DomainRuleViolationError,
    )
    expect(() => todo.update(undefined, 'New description', undefined)).toThrow(
      DomainRuleViolationError,
    )
  })

  it('allows reopening and editing in the same update', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-01-01T00:00:00.000Z'))

    const todo = Todo.create({ title: 'Title', isCompleted: true })
    vi.setSystemTime(new Date('2025-01-01T00:10:00.000Z'))

    todo.update('New title', undefined, false)

    expect(todo.isCompleted).toBe(false)
    expect(todo.title).toBe('New title')
    expect(todo.updatedAt?.toISOString()).toBe('2025-01-01T00:10:00.000Z')
  })

  it('can edit and complete in the same update', () => {
    const todo = Todo.create({ title: 'Title', isCompleted: false })
    todo.update('New title', undefined, true)

    expect(todo.title).toBe('New title')
    expect(todo.isCompleted).toBe(true)
    expect(todo.updatedAt).toBeInstanceOf(Date)
  })

  it('trims description and can clear it to undefined', () => {
    const todo = Todo.create({ title: 'Title', description: 'Desc' })

    todo.update(undefined, '  Updated  ', undefined)
    expect(todo.description).toBe('Updated')

    todo.update(undefined, '   ', undefined)
    expect(todo.description).toBeUndefined()
  })
})
