import { Logger, ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  )

  app.setGlobalPrefix('api')
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { groups: ['transform'] },
    }),
  )

  const port = process.env.PORT ?? 3000
  await app.listen(port, '0.0.0.0')

  const logger = new Logger('Bootstrap')
  logger.log(`App is ready and listening on port ${port} 🚀`)
}

bootstrap().catch(handleError)

function handleError(error: unknown) {
  // eslint-disable-next-line no-console
  console.error(error)
  // eslint-disable-next-line unicorn/no-process-exit
  process.exit(1)
}

process.on('uncaughtException', handleError)
process.on('unhandledRejection', handleError)
