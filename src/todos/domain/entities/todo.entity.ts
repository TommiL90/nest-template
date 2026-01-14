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

  get description(): string | undefined {
    return this.props.description
  }

  get isCompleted(): boolean {
    return this.props.isCompleted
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

  /**
   * Marca la tarea como completada
   */
  complete(): void {
    if (!this.props.isCompleted) {
      this.props.isCompleted = true
      this.touch()
    }
  }

  /**
   * Marca la tarea como no completada
   */
  uncomplete(): void {
    if (this.props.isCompleted) {
      this.props.isCompleted = false
      this.touch()
    }
  }

  /**
   * Actualiza el título de la tarea con validación
   */
  updateTitle(title: string): void {
    if (!title || title.trim().length === 0) {
      throw new Error('Title cannot be empty')
    }
    this.props.title = title.trim()
    this.touch()
  }

  /**
   * Actualiza la descripción de la tarea
   */
  updateDescription(description?: string): void {
    this.props.description = description?.trim() || undefined
    this.touch()
  }

  /**
   * Actualiza el estado de completado de la tarea
   */
  updateCompletionStatus(isCompleted: boolean): void {
    if (isCompleted) {
      this.complete()
    } else {
      this.uncomplete()
    }
  }

  /**
   * Actualiza la tarea aplicando solo los campos definidos (útil para PATCH)
   */
  update(
    title: string | undefined,
    description: string | undefined,
    isCompleted: boolean | undefined,
  ): void {
    // Para PATCH: solo aplicar cambios cuando el campo venga definido
    if (title !== undefined) {
      this.updateTitle(title)
    }
    if (description !== undefined) {
      this.updateDescription(description)
    }
    if (isCompleted !== undefined) {
      this.updateCompletionStatus(isCompleted)
    }
  }

  static create(
    props: Optional<TodoProps, 'createdAt' | 'isCompleted' | 'updatedAt'>,
    id?: UniqueEntityId,
  ): Todo {
    // Validar título
    if (!props.title || props.title.trim().length === 0) {
      throw new Error('Title is required and cannot be empty')
    }

    const now = new Date()
    const todo = new Todo(
      {
        ...props,
        title: props.title.trim(),
        description: props.description?.trim(),
        isCompleted: props.isCompleted ?? false,
        createdAt: now, // Siempre usar fecha actual al crear
        updatedAt: undefined, // No setear al crear, solo cuando hay cambios
      },
      id?.toString(),
    )

    return todo
  }
}
