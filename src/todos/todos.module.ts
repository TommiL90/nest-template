import { Module } from '@nestjs/common'
import { TodosService } from './application/todos.service'
import { ITodoRepository } from './domain/repositories/todo.repository.interface'
import { TodosController } from './infrastructure/http/todos.controller'
import { InMemoryTodoRepository } from './infrastructure/persistence/in-memory-todo.repository'

@Module({
  controllers: [TodosController],
  providers: [
    TodosService,
    {
      provide: ITodoRepository,
      useClass: InMemoryTodoRepository,
    },
  ],
  exports: [TodosService],
})
export class TodosModule {}
