import { Module } from '@nestjs/common'
import { CreateTodoUseCase } from './application/use-cases/create-todo.use-case'
import { DeleteTodoUseCase } from './application/use-cases/delete-todo.use-case'
import { GetTodoUseCase } from './application/use-cases/get-todo.use-case'
import { GetTodosUseCase } from './application/use-cases/get-todos.use-case'
import { UpdateTodoUseCase } from './application/use-cases/update-todo.use-case'
import { ITodoRepository } from './domain/repositories/todo.repository.interface'
import { TodosController } from './infrastructure/http/todos.controller'
import { NotImplementedTodoRepository } from './infrastructure/persistence/not-implemented-todo.repository'

@Module({
  controllers: [TodosController],
  providers: [
    CreateTodoUseCase,
    GetTodosUseCase,
    GetTodoUseCase,
    UpdateTodoUseCase,
    DeleteTodoUseCase,
    {
      provide: ITodoRepository,
      useClass: NotImplementedTodoRepository,
    },
  ],
})
export class TodosModule {}
