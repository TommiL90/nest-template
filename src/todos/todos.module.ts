import { Module } from '@nestjs/common'
import { PrismaModule } from '@/shared/infrastructure/prisma/prisma.module'
import { CreateTodoUseCase } from './application/use-cases/create-todo.use-case'
import { DeleteTodoUseCase } from './application/use-cases/delete-todo.use-case'
import { GetTodoUseCase } from './application/use-cases/get-todo.use-case'
import { GetTodosUseCase } from './application/use-cases/get-todos.use-case'
import { UpdateTodoUseCase } from './application/use-cases/update-todo.use-case'
import { ITodoRepository } from './domain/repositories/todo.repository.interface'
import { TodosController } from './infrastructure/http/todos.controller'
import { PrismaTodoRepository } from './infrastructure/persistence/prisma-todo.repository'

@Module({
  imports: [PrismaModule],
  controllers: [TodosController],
  providers: [
    CreateTodoUseCase,
    GetTodosUseCase,
    GetTodoUseCase,
    UpdateTodoUseCase,
    DeleteTodoUseCase,
    {
      provide: ITodoRepository,
      useClass: PrismaTodoRepository,
    },
  ],
})
export class TodosModule {}
