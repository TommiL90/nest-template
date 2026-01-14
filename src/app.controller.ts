import { Controller, Get } from '@nestjs/common'
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger'
import { AppService } from './app.service'

@ApiTags('app')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @ApiOperation({ summary: 'Endpoint de salud de la aplicación' })
  @ApiOkResponse({ description: 'Mensaje de bienvenida' })
  getHello(): string {
    return this.appService.getHello()
  }
}
