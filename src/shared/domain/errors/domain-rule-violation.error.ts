export class DomainRuleViolationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'DomainRuleViolationError'
  }
}
