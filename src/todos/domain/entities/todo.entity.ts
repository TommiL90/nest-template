import { Entity } from '@/shared/domain/entities/entity'
import { DomainRuleViolationError } from '@/shared/domain/errors/domain-rule-violation.error'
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

  toJSON() {
    return {
      id: this.id.toValue(),
      title: this.title,
      description: this.description ?? undefined,
      isCompleted: this.isCompleted,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt ?? undefined,
    }
  }

  private touch() {
    this.props.updatedAt = new Date()
  }

  /**
   * Marca la tarea como completada
   */
  private complete(): boolean {
    if (this.props.isCompleted) return false
    this.props.isCompleted = true
    return true
  }

  /**
   * Marca la tarea como no completada
   */
  private uncomplete(): boolean {
    if (!this.props.isCompleted) return false
    this.props.isCompleted = false
    return true
  }

  /**
   * Actualiza el título de la tarea con validación
   */
  private updateTitle(title: string): boolean {
    if (this.props.isCompleted) {
      throw new DomainRuleViolationError(
        'No se puede editar una tarea completada. Reábrela primero.',
      )
    }
    if (!title || title.trim().length === 0) {
      throw new DomainRuleViolationError('Title cannot be empty')
    }
    const next = title.trim()
    if (this.props.title === next) return false
    this.props.title = next
    return true
  }

  /**
   * Actualiza la descripción de la tarea
   */
  private updateDescription(description?: string): boolean {
    if (this.props.isCompleted) {
      throw new DomainRuleViolationError(
        'No se puede editar una tarea completada. Reábrela primero.',
      )
    }
    const next = description?.trim() || undefined
    if (this.props.description === next) return false
    this.props.description = next
    return true
  }

  /**
   * Actualiza el estado de completado de la tarea
   */
  private updateCompletionStatus(isCompleted: boolean): boolean {
    return isCompleted ? this.complete() : this.uncomplete()
  }

  static create(
    props: Optional<TodoProps, 'createdAt' | 'isCompleted' | 'updatedAt'>,
    id?: UniqueEntityId,
  ): Todo {
    // Validar que title sea string
    if (typeof props.title !== 'string') {
      throw new DomainRuleViolationError('Title must be a string')
    }

    // Validar título
    if (!props.title || props.title.trim().length === 0) {
      throw new DomainRuleViolationError(
        'Title is required and cannot be empty',
      )
    }

    // Validar que description sea string si está presente
    if (
      props.description !== undefined &&
      typeof props.description !== 'string'
    ) {
      throw new DomainRuleViolationError('Description must be a string')
    }

    const now = new Date()
    const todo = new Todo(
      {
        ...props,
        title: props.title.trim(),
        description: props.description?.trim(),
        isCompleted: props.isCompleted ?? false,
        createdAt: now,
        updatedAt: now,
      },
      id?.toString(),
    )

    return todo
  }

  /**
   * Actualiza la tarea aplicando solo los campos definidos (útil para PATCH)
   */
  update(
    title: string | undefined,
    description: string | undefined,
    isCompleted: boolean | undefined,
  ): void {
    let changed = false

    // Para PATCH:
    // - permitir "reabrir" (isCompleted=false) y luego editar en la misma request
    // - bloquear edición de title/description si sigue completada
    if (isCompleted !== undefined && isCompleted === false) {
      changed = this.updateCompletionStatus(false) || changed
    }

    if (title !== undefined) {
      changed = this.updateTitle(title) || changed
    }
    if (description !== undefined) {
      changed = this.updateDescription(description) || changed
    }

    if (isCompleted !== undefined && isCompleted === true) {
      changed = this.updateCompletionStatus(true) || changed
    }

    if (changed) {
      this.touch()
    }
  }
}
