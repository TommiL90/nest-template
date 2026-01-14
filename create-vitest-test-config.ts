import { loadEnv } from 'vite'
// import type { InlineConfig } from 'vitest/config'

export const createVitestTestConfig = (testingType: string): any => {
  return {
    root: './',
    globals: true,
    isolate: false,
    passWithNoTests: true,
    include: [`tests/${testingType}/**/*.test.ts`],
    env: loadEnv('test', process.cwd(), '') as Record<string, string>,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      reportsDirectory: `coverage/${testingType}`,
      include: ['src/**/*.ts'],
      exclude: ['src/main.ts'],
    },
  }
}
