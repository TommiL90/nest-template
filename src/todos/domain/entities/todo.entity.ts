import { Entity } from '@/shared/domain/entities/entity'
import { Optional } from '@/shared/domain/types/optional'
import { UniqueEntityId } from '@/shared/domain/value-objects/unique-entity-id'

export interface TodoProps {
  title: string
  description?: string
  isCompleted: boolean
  createdAt: Date
  updatedAt?: Date
}

export class Todo extends Entity<TodoProps> {
  get title(): string {
    return this.props.title
  }

  set title(title: string) {
    this.props.title = title
    this.touch()
  }

  get description(): string | undefined {
    return this.props.description
  }

  set description(description: string | undefined) {
    this.props.description = description
    this.touch()
  }

  get isCompleted(): boolean {
    return this.props.isCompleted
  }

  set isCompleted(isCompleted: boolean) {
    this.props.isCompleted = isCompleted
    this.touch()
  }

  get createdAt(): Date {
    return this.props.createdAt
  }

  get updatedAt(): Date | undefined {
    return this.props.updatedAt
  }

  private touch() {
    this.props.updatedAt = new Date()
  }

  static create(
    props: Optional<TodoProps, 'createdAt' | 'isCompleted'>,
    id?: UniqueEntityId,
  ): Todo {
    const todo = new Todo(
      {
        ...props,
        isCompleted: props.isCompleted ?? false,
        createdAt: props.createdAt ?? new Date(),
        updatedAt: props.updatedAt ?? new Date(),
      },
      id?.toString(), // Pasamos el string al constructor de Entity
    )

    return todo
  }
}
