import { UniqueEntityId } from './value-object-id'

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

// Ejemplo de uso
type UserProps = {
  name: string
  email: string
  password: string
}

class User extends Entity<UserProps> {
  protected constructor(props: UserProps, id?: string) {
    super(props, id)
  }

  get name() {
    return this.props.name
  }

  get email() {
    return this.props.email
  }

  get password() {
    return this.props.password
  }

  static create(props: UserProps, id?: string) {
    return new User(props, id)
  }
}

const user = User.create({
  name: 'John Doe',
  email: 'john.doe@example.com',
  password: '123456',
})

console.log(user.id.toString())
