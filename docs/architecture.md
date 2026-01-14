# Arquitectura (Domain / Application / Infrastructure)

Este template organiza cada *bounded context* (por ejemplo `todos`) siguiendo un estilo Clean/Hexagonal:

## Capas

### `domain/`
- Entidades, value objects, reglas de negocio.
- Define *ports* (interfaces) que necesita para persistencia u otros detalles.

Ejemplo:
- `src/todos/domain/repositories/todo.repository.interface.ts`

### `application/`
- Casos de uso (orquestación) que dependen de los *ports* del dominio.
- No conoce implementaciones concretas (DB, HTTP, etc.).

Ejemplo:
- `src/todos/application/use-cases/*`

### `infrastructure/`
- Adaptadores concretos: HTTP controllers, persistencia, integraciones externas.
- Implementa los *ports* definidos en `domain/`.

Ejemplos:
- `src/todos/infrastructure/http/*`
- `src/todos/infrastructure/persistence/*`

## ¿Dónde van los In-Memory Repositories?

Regla del template: **los in-memory repositories son solo para tests**.

### Tests (fakes)
Ubícalos en `tests/repositories/**` y, en tests, reemplaza el provider con `overrideProvider(...)`.

Ejemplo:
- `tests/repositories/todos/in-memory-todo.repository.ts`

Ejemplo (override en Nest TestingModule):
```ts
import { Test } from '@nestjs/testing'
import { ITodoRepository } from '@/todos/domain/repositories/todo.repository.interface'
import { InMemoryTodoRepository } from '../../repositories/todos/in-memory-todo.repository'
import { TodosModule } from '@/todos/todos.module'

await Test.createTestingModule({ imports: [TodosModule] })
  .overrideProvider(ITodoRepository)
  .useClass(InMemoryTodoRepository)
  .compile()
```

### Runtime
En runtime debes bindear `ITodoRepository` a una implementación real en `src/todos/infrastructure/persistence/*`.

Nota: por defecto, `TodosModule` usa `NotImplementedTodoRepository` y lanzará error si intentas usar endpoints de `todos` sin configurar persistencia.
