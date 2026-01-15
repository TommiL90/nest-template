import { Module } from '@nestjs/common'
import { PrismaModule } from './shared/infrastructure/prisma/prisma.module'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { TodosModule } from './todos/todos.module'

@Module({
  imports: [PrismaModule, TodosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
