import { describe, expect, it } from 'vitest'
import { UniqueEntityId } from '@/shared/domain/value-objects/unique-entity-id'

describe('UniqueEntityId', () => {
  describe('constructor', () => {
    it('should generate UUID when no value provided', () => {
      const id = new UniqueEntityId()

      expect(id.toString()).toBeDefined()
      expect(id.toString().length).toBeGreaterThan(0)
      expect(typeof id.toString()).toBe('string')
    })

    it('should use provided value', () => {
      const customId = 'custom-id-123'
      const id = new UniqueEntityId(customId)

      expect(id.toString()).toBe(customId)
      expect(id.toValue()).toBe(customId)
    })

    it('should generate different UUIDs for each instance', () => {
      const id1 = new UniqueEntityId()
      const id2 = new UniqueEntityId()

      expect(id1.toString()).not.toBe(id2.toString())
    })
  })

  describe('toString', () => {
    it('should return string value', () => {
      const id = new UniqueEntityId('test-id')

      expect(id.toString()).toBe('test-id')
      expect(typeof id.toString()).toBe('string')
    })

    it('should return same value on multiple calls', () => {
      const id = new UniqueEntityId('test-id')

      expect(id.toString()).toBe(id.toString())
    })
  })

  describe('toValue', () => {
    it('should return string value', () => {
      const id = new UniqueEntityId('test-id')

      expect(id.toValue()).toBe('test-id')
      expect(typeof id.toValue()).toBe('string')
    })

    it('should return same value as toString', () => {
      const id = new UniqueEntityId('test-id')

      expect(id.toValue()).toBe(id.toString())
    })
  })

  describe('equals', () => {
    it('should return true for same id', () => {
      const id1 = new UniqueEntityId('same-id')
      const id2 = new UniqueEntityId('same-id')

      expect(id1.equals(id2)).toBe(true)
    })

    it('should return false for different ids', () => {
      const id1 = new UniqueEntityId('id-1')
      const id2 = new UniqueEntityId('id-2')

      expect(id1.equals(id2)).toBe(false)
    })

    it('should return false when comparing with generated UUID', () => {
      const id1 = new UniqueEntityId()
      const id2 = new UniqueEntityId()

      expect(id1.equals(id2)).toBe(false)
    })

    it('should be symmetric', () => {
      const id1 = new UniqueEntityId('same-id')
      const id2 = new UniqueEntityId('same-id')

      expect(id1.equals(id2)).toBe(id2.equals(id1))
    })
  })

  describe('static methods', () => {
    describe('create', () => {
      it('should create with provided value', () => {
        const id = UniqueEntityId.create('static-id')

        expect(id.toString()).toBe('static-id')
        expect(id).toBeInstanceOf(UniqueEntityId)
      })

      it('should create with generated UUID when no value provided', () => {
        const id = UniqueEntityId.create()

        expect(id.toString()).toBeDefined()
        expect(id.toString().length).toBeGreaterThan(0)
        expect(id).toBeInstanceOf(UniqueEntityId)
      })
    })

    describe('generate', () => {
      it('should generate new UniqueEntityId', () => {
        const id = UniqueEntityId.generate()

        expect(id).toBeInstanceOf(UniqueEntityId)
        expect(id.toString()).toBeDefined()
        expect(id.toString().length).toBeGreaterThan(0)
      })

      it('should generate different IDs on each call', () => {
        const id1 = UniqueEntityId.generate()
        const id2 = UniqueEntityId.generate()

        expect(id1.toString()).not.toBe(id2.toString())
      })
    })
  })
})
