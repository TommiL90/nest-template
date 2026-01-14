import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common'
import { CreateTodoUseCase } from '../../application/use-cases/create-todo.use-case'
import { DeleteTodoUseCase } from '../../application/use-cases/delete-todo.use-case'
import { GetTodoUseCase } from '../../application/use-cases/get-todo.use-case'
import { GetTodosUseCase } from '../../application/use-cases/get-todos.use-case'
import { UpdateTodoUseCase } from '../../application/use-cases/update-todo.use-case'
import { CreateTodoDto } from '../../dto/create-todo.dto'
import { UpdateTodoDto } from '../../dto/update-todo.dto'

@Controller('todos')
export class TodosController {
  constructor(
    private readonly createTodoUseCase: CreateTodoUseCase,
    private readonly getTodosUseCase: GetTodosUseCase,
    private readonly getTodoUseCase: GetTodoUseCase,
    private readonly updateTodoUseCase: UpdateTodoUseCase,
    private readonly deleteTodoUseCase: DeleteTodoUseCase,
  ) {}

  @Post()
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.createTodoUseCase.execute(createTodoDto)
  }

  @Get()
  findAll() {
    return this.getTodosUseCase.execute()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.getTodoUseCase.execute(id)
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto) {
    return this.updateTodoUseCase.execute(id, updateTodoDto)
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deleteTodoUseCase.execute(id)
  }
}
