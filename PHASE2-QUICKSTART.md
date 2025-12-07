# Phase 2: Domain Layer Quick Start

## What Was Added

Phase 2 implements the **Domain Layer** - the heart of the application's business logic.

### 7 Domain Models Created
```
src/domain/models/
├── NormalizedSpec.ts          # Represents an OpenAPI spec
├── Operation.ts               # Represents an API endpoint
├── EnvironmentConfig.ts       # Represents an API environment
├── TestCaseDefinition.ts      # Represents a single test
├── RunPlan.ts                 # Represents a test execution plan
├── RunReport.ts               # Represents test results
└── PayloadTemplate.ts         # Represents request payload structure
```

### 3 Repository Interfaces Created
```
src/domain/repositories/
├── SpecRepository.ts          # Interface for spec persistence
├── EnvironmentRepository.ts   # Interface for environment persistence
└── RunRepository.ts           # Interface for run plan/report persistence
```

## Key Concepts

### Domain Models
Pure TypeScript `interface` definitions that represent business entities:
- No framework dependencies
- No external libraries
- No implementation details
- Focus on **what** the data represents, not **how** it's stored

### Repository Pattern
Repository interfaces define contracts for data persistence:
- Allows the domain to be independent of storage
- Enables switching between in-memory, database, API backends
- Phase 3 will implement in-memory versions
- Phase 12 will implement database versions

## Using Domain Models in Code

### Import types
```typescript
import type {
  NormalizedSpec,
  Operation,
  EnvironmentConfig,
  TestCaseDefinition,
  RunPlan,
  RunReport,
} from '../../domain';
```

### Create instances
```typescript
const spec: NormalizedSpec = {
  id: 'spec-1',
  title: 'My API',
  version: '1.0.0',
  servers: [{ url: 'https://api.example.com' }],
  operations: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

const env: EnvironmentConfig = {
  id: 'env-dev',
  name: 'development',
  baseUrl: 'http://localhost:3000',
  headers: {},
  createdAt: new Date(),
  updatedAt: new Date(),
};

const testCase: TestCaseDefinition = {
  id: 'test-1',
  operationId: 'op-1',
  specId: 'spec-1',
  name: 'Test my endpoint',
  testType: 'happy-path',
  payloadStrategy: 'minimal',
  expectedStatusCode: 200,
  assertions: [],
  tags: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};
```

## Build and Test

### Build TypeScript
```bash
npm run build
```
✅ TypeScript compilation should complete without errors

### Run Tests
```bash
npm test
```
✅ All 6 logger tests should pass

## File Organization Guide

**Never put implementation in the domain layer!**

```
CORRECT ✅                          WRONG ❌
└── src/domain/models/           └── src/domain/models/
    └── NormalizedSpec.ts            └── NormalizedSpec.ts
        (pure interface)             (imports axios, express, etc)
        (no imports from             (implements HTTP logic)
         core, api, infrastructure)
```

## Next Steps: Phase 3

Phase 3 will implement in-memory repositories:
```typescript
// Phase 3 will create these implementations:
class SpecRepositoryMemory implements SpecRepository { ... }
class EnvironmentRepositoryMemory implements EnvironmentRepository { ... }
class RunRepositoryMemory implements RunRepository { ... }
```

These will allow:
- Storing specs, environments, and run plans in memory
- Development and testing without a database
- Quick integration testing
- Later replacement with database implementations

## Troubleshooting

### Build fails with "Cannot find module"
- Run `npm run build` from project root
- Check all imports use correct relative paths
- Verify all domain files are in `src/domain/`

### Tests don't run
```bash
npm test
```
Should show 6 passing logger tests + no test file errors

### TypeScript errors
The domain layer should have **zero** external dependencies:
- No imports from `express`, `axios`, `winston`, etc.
- No imports from `src/api/`, `src/infrastructure/`, `src/core/`
- Only imports from `src/domain/` or Node.js built-ins

## Summary

Phase 2 establishes the **domain** - the core business logic completely independent of technology choices. This is the most stable layer and changes least frequently.

Next: Phase 3 will provide concrete implementations for data storage.

---

**Status**: ✅ Phase 2 Complete
**Next**: Phase 3 - In-Memory Repository Implementation
