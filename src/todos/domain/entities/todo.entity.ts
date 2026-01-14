import { Entity } from '@/shared/domain/entities/entity'

export interface TodoProps {
  title: string
  description?: string
  isCompleted: boolean
  createdAt: Date
}

export class Todo extends Entity<TodoProps> {
  private constructor(props: TodoProps, id?: string) {
    super(props, id)
  }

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

  public update(props: Partial<TodoProps>): void {
    Object.assign(this.props, props)
  }

  static create(props: TodoProps, id?: string): Todo {
    return new Todo(props, id)
  }
}
