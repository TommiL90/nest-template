import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsOptional, IsString } from 'class-validator'

export class CreateTodoDto {
  @ApiProperty({
    description: 'Título de la tarea',
    example: 'Completar documentación',
  })
  @IsString()
  @IsNotEmpty()
  title: string

  @ApiProperty({
    description: 'Descripción detallada de la tarea',
    example: 'Escribir la documentación completa del proyecto',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string
}
