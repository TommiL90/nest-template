# GEMINI.md

## Project Overview

This is a **NestJS** starter template, providing a foundation for building scalable and efficient server-side applications with Node.js and TypeScript. It uses the standard NestJS modular architecture and is configured to use **Fastify** as the underlying HTTP server for better performance.

### Key Technologies
- **Framework:** [NestJS](https://nestjs.com/) (v11) with **Fastify**
- **Language:** [TypeScript](https://www.typescriptlang.org/) (ES2023)
- **Compiler:** [SWC](https://swc.rs/) (Speedy Web Compiler)
- **Runtime (Dev):** [tsx](https://tsx.is/)
- **Package Manager:** [pnpm](https://pnpm.io/)
- **Testing:** [Jest](https://jestjs.io/) (with `@swc/jest`) & [Supertest](https://github.com/visionmedia/supertest)
- **Linting & Formatting:** [Biome](https://biomejs.dev/)

## Building and Running

### Installation
```bash
pnpm install
```

### Development
```bash
# Start in watch mode (uses SWC)
pnpm run start:dev

# Start in debug mode
pnpm run start:debug
```

### Production
```bash
# Build the project (uses SWC)
pnpm run build

# Run the production build
pnpm run start:prod
```

### Testing
```bash
# Run unit tests (uses @swc/jest)
pnpm run test

# Run e2e tests (uses @swc/jest)
pnpm run test:e2e

# Run tests with coverage
pnpm run test:cov
```

### Linting and Formatting
```bash
# Run Biome check (format, lint, and organize imports)
pnpm run check

# Run only linting
pnpm run lint

# Run only formatting
pnpm run format
```

## Development Conventions

### Architecture
- Follows the standard NestJS structure:
    - `src/main.ts`: Entry point of the application.
    - `src/app.module.ts`: Root module.
    - `src/app.controller.ts`: Sample controller.
    - `src/app.service.ts`: Sample service.

### Coding Style
- **Naming Conventions:** Files should follow the NestJS naming convention (e.g., `name.controller.ts`, `name.service.ts`, `name.module.ts`).
- **TypeScript:** Uses `strictNullChecks` and `nodenext` module resolution.
- **Compiler:** SWC is configured in `nest-cli.json` as the default builder with type checking enabled. Configuration is in `.swcrc`.
- **Linting & Formatting:** Biome is used for consistent code style, linting, and import organization. Configuration can be found in `biome.json`.
- **Semicolons:** Not used (except where necessary).
- **Quotes:** Single quotes for strings.



### Testing Practices
- **Unit Tests:** Located alongside source files with the `.spec.ts` extension.
- **E2E Tests:** Located in the `test/` directory with the `.e2e-spec.ts` extension.
