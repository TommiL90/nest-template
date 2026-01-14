import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common'
import {
  ApiBody,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger'
import { CreateTodoUseCase } from '../../application/use-cases/create-todo.use-case'
import { DeleteTodoUseCase } from '../../application/use-cases/delete-todo.use-case'
import { GetTodoUseCase } from '../../application/use-cases/get-todo.use-case'
import { GetTodosUseCase } from '../../application/use-cases/get-todos.use-case'
import { UpdateTodoUseCase } from '../../application/use-cases/update-todo.use-case'
import { CreateTodoDto } from '../../dto/create-todo.dto'
import { UpdateTodoDto } from '../../dto/update-todo.dto'

@ApiTags('todos')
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
  @ApiOperation({ summary: 'Crear una nueva tarea' })
  @ApiBody({ type: CreateTodoDto })
  @ApiCreatedResponse({ description: 'Tarea creada exitosamente' })
  create(@Body() createTodoDto: CreateTodoDto) {
    return this.createTodoUseCase.execute(createTodoDto)
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las tareas' })
  @ApiOkResponse({ description: 'Lista de tareas obtenida exitosamente' })
  findAll() {
    return this.getTodosUseCase.execute()
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una tarea por ID' })
  @ApiParam({ name: 'id', description: 'ID de la tarea' })
  @ApiOkResponse({ description: 'Tarea encontrada' })
  @ApiNotFoundResponse({ description: 'Tarea no encontrada' })
  findOne(@Param('id') id: string) {
    return this.getTodoUseCase.execute(id)
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar parcialmente una tarea' })
  @ApiParam({ name: 'id', description: 'ID de la tarea' })
  @ApiBody({ type: UpdateTodoDto })
  @ApiOkResponse({ description: 'Tarea actualizada exitosamente' })
  @ApiNotFoundResponse({ description: 'Tarea no encontrada' })
  update(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto) {
    return this.updateTodoUseCase.execute(id, updateTodoDto)
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una tarea' })
  @ApiParam({ name: 'id', description: 'ID de la tarea' })
  @ApiNoContentResponse({ description: 'Tarea eliminada exitosamente' })
  @ApiNotFoundResponse({ description: 'Tarea no encontrada' })
  remove(@Param('id') id: string) {
    return this.deleteTodoUseCase.execute(id)
  }
}
