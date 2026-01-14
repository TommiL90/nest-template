// Value Object ID

export class UniqueEntityId {
  private value: string

  constructor(value?: string) {
    this.value = value ?? crypto.randomUUID()
  }

  toString() {
    return this.value
  }

  toValue() {
    return this.value
  }

  equals(id: UniqueEntityId) {
    return this.value === id.value
  }

  // Métodos estáticos de utilidad (opcional)
  static create(value?: string): UniqueEntityId {
    return new UniqueEntityId(value)
  }

  static generate(): UniqueEntityId {
    return new UniqueEntityId()
  }
}
