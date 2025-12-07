# Swagger AI Agent

An enterprise-grade, API-first Swagger/OpenAPI testing and automation agent built with Node.js, TypeScript, and Express.

## Project Overview

This service provides:
- **Swagger/OpenAPI Ingestion** – Import specs from URL, file, or Git repository
- **Spec Normalization** – Convert Swagger 2.0 and OpenAPI 3.x to a unified internal model
- **Environment Management** – Configure multiple named environments (dev, qa, stage, prod)
- **HTTP Execution** – Execute API calls using Axios and generate reports
- **Test Generation** – Generate Jest + Axios test code from specs
- **MCP Integration** – Expose tools for AI agents to discover, plan, and execute API operations
- **LLM-Assisted Payloads** – Use LLM to build realistic request payloads from schemas

## Getting Started

### Prerequisites
- Node.js 16+ (18+ recommended)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Server runs on `http://localhost:3000`

### Build
```bash
npm run build
```

### Production
```bash
npm start
```

### Testing
```bash
npm test
npm run test:watch
```

## Project Structure

```
src/
├── core/              # Application core (config, errors, middlewares, server)
├── api/               # Controllers, routes, DTOs, validators
├── application/       # Use cases (business logic)
├── domain/            # Domain models and repository interfaces
├── infrastructure/    # Adapters (HTTP, Swagger parser, MCP, LLM, persistence, logging)
├── utils/             # Utility functions and helpers
└── tests/             # Unit and integration tests
```

## Layering

- **Domain Layer**: Pure business logic, no external dependencies
- **Infrastructure Layer**: Adapters to HTTP, parsers, MCP, LLM, databases
- **API Layer**: Thin controllers, DTOs, validators
- **Application Layer**: Use cases that orchestrate domain + infrastructure

## API Endpoints (Phase 1 Stubs)

### Spec APIs
- `POST /api/spec/import` – Import Swagger/OpenAPI spec
- `POST /api/spec/validate` – Validate a spec
- `GET /api/spec/:specId` – Get spec metadata
- `GET /api/spec/:specId/operations` – List operations
- `GET /api/spec/:specId/tags` – List tags

### Environment APIs
- `POST /api/environment` – Create environment
- `GET /api/spec/:specId/environments` – List environments
- `GET /api/environment/:envId` – Get environment
- `PUT /api/environment/:envId` – Update environment
- `DELETE /api/environment/:envId` – Delete environment

### Execution APIs
- `POST /api/execution/plan` – Plan a run
- `POST /api/execution/run` – Execute a run
- `GET /api/execution/status/:runId` – Get run status
- `POST /api/execution/retry-failed` – Retry failed tests

### Test Generation APIs
- `POST /api/testgen/generate-axios-tests` – Generate Jest + Axios tests
- `GET /api/testgen/spec/:specId/preview` – Preview generated tests

### MCP APIs
- `POST /api/mcp/swagger/list-operations` – List operations (MCP)
- `POST /api/mcp/swagger/plan-run` – Plan run (MCP)
- `POST /api/mcp/swagger/execute-operation` – Execute operation (MCP)
- `POST /api/mcp/swagger/generate-axios-tests` – Generate tests (MCP)

### Health Check
- `GET /health` – Health check endpoint

## Phases

1. **Phase 1** (Current): Project setup, Express skeleton, logging, error handling
2. **Phase 2**: Domain models and repository interfaces
3. **Phase 3**: Infrastructure adapters skeleton
4. **Phase 4**: Spec ingestion, normalization, validation
5. **Phase 5**: Environment configuration
6. **Phase 6**: Run planning
7. **Phase 7**: Axios execution engine
8. **Phase 8**: Test generation (Jest + Axios)
9. **Phase 9**: LLM-assisted payload builder
10. **Phase 10**: MCP tool integration
11. **Phase 11**: Retry and reporting
12. **Phase 12**: Hardening and pre-DB readiness

## Environment Variables

- `NODE_ENV` – Environment (`development`, `test`, `production`)
- `PORT` – HTTP server port (default: 3000)
- `LOG_LEVEL` – Winston log level (default: debug)

## License

MIT
