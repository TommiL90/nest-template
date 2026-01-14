import { UniqueEntityId } from '../value-objects/unique-entity-id'

export abstract class Entity<T> {
  protected readonly _id: UniqueEntityId
  protected readonly props: T

  protected constructor(props: T, id?: string) {
    this._id = new UniqueEntityId(id)
    this.props = props
  }

  get id(): UniqueEntityId {
    return this._id
  }
}
