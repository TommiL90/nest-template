import { ApiProperty } from '@nestjs/swagger'
import { IsBoolean, IsOptional, IsString } from 'class-validator'

export class UpdateTodoDto {
  @ApiProperty({
    description: 'Título de la tarea',
    example: 'Completar documentación',
    required: false,
  })
  @IsString()
  @IsOptional()
  title?: string

  @ApiProperty({
    description: 'Descripción detallada de la tarea',
    example: 'Escribir la documentación completa del proyecto',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string

  @ApiProperty({
    description: 'Estado de completado de la tarea',
    example: true,
    required: false,
  })
  @IsBoolean()
  @IsOptional()
  isCompleted?: boolean
}
