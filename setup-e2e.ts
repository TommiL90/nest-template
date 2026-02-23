import { execSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { PrismaPg } from '@prisma/adapter-pg'
import { config } from 'dotenv'
import { PrismaClient } from 'generated/prisma/client'

// import { Redis } from 'ioredis'

config({ path: '.env', override: true })
config({ path: '.env.test', override: true })

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set')
}

const connectionString = process.env.DATABASE_URL
const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

// const redis = new Redis({
//   host: process.env.REDIS_HOST ?? 'localhost',
//   port: Number(process.env.REDIS_PORT ?? 6379),
//   db: Number(process.env.REDIS_DB ?? 0),
// })

function generateUniqueDatabaseURL(schemaId: string) {
  if (!process.env.DATABASE_URL) {
    throw new Error('Please provide a DATABASE_URL environment variable')
  }

  const url = new URL(process.env.DATABASE_URL)

  url.searchParams.set('schema', schemaId)

  return url.toString()
}

const schemaId = randomUUID()

beforeAll(async () => {
  const databaseURL = generateUniqueDatabaseURL(schemaId)

  process.env.DATABASE_URL = databaseURL

  // DomainEvents.shouldRun = false

  // await redis.flushdb()

  execSync('pnpm prisma migrate deploy')
  console.log('Created schema:', schemaId)
  console.log('Database URL:', databaseURL)
})

afterAll(async () => {
  console.log('Dropping schema:', schemaId)
  await prisma.$executeRawUnsafe(`DROP SCHEMA IF EXISTS "${schemaId}" CASCADE`)
  await prisma.$disconnect()
  // await redis.quit()
  console.log('Closed database connection')
})
