# Phase 2: Domain Layer Implementation

## Overview

Phase 2 implements the **Domain Layer** of the clean architecture. This layer contains all business logic, domain models, and repository interfaces with **zero external dependencies**.

## Architecture Principle

The Domain Layer must:
- ✅ Be completely **independent** of frameworks, libraries, and external concerns
- ✅ Contain only **pure business logic** expressed as TypeScript types
- ✅ Define **contracts** (repository interfaces) for data persistence
- ✅ Use **value objects and aggregates** to represent business concepts
- ✅ Never import from infrastructure, API, or application layers

## Files Structure

```
src/domain/
├── models/                          # Domain entities and value objects
│   ├── NormalizedSpec.ts           # OpenAPI spec representation
│   ├── Operation.ts                # Single API operation/endpoint
│   ├── EnvironmentConfig.ts        # API environment configuration
│   ├── TestCaseDefinition.ts       # Test case structure
│   ├── RunPlan.ts                  # Test execution plan
│   ├── RunReport.ts                # Test execution results
│   └── PayloadTemplate.ts          # Request payload templates
│
├── repositories/                    # Repository interfaces
│   ├── SpecRepository.ts           # Spec persistence interface
│   ├── EnvironmentRepository.ts    # Environment persistence interface
│   └── RunRepository.ts            # Run plan/report persistence interface
│
└── index.ts                        # Public API exports
```

## Domain Models

### 1. NormalizedSpec
Represents a normalized OpenAPI specification with:
- **id, title, version**: Basic metadata
- **servers**: Available API servers
- **operations**: List of API endpoints
- **tags**: Operation categorization
- **securitySchemes**: Authentication definitions

```typescript
import type { NormalizedSpec } from '@domain/models/NormalizedSpec';

const spec: NormalizedSpec = {
  id: 'spec-123',
  title: 'Pet Store API',
  version: '1.0.0',
  servers: [{ url: 'https://api.example.com' }],
  operations: [...],
  createdAt: new Date(),
  updatedAt: new Date(),
};
```

### 2. Operation
Represents a single API operation (endpoint) with:
- **method, path**: HTTP verb and URL pattern
- **parameters**: Query, path, header, and cookie parameters
- **requestBody**: Expected request payload schema
- **responses**: Possible response definitions
- **security**: Authentication requirements

```typescript
import type { Operation } from '@domain/models/Operation';

const operation: Operation = {
  id: 'get-users-list',
  specId: 'spec-123',
  method: 'GET',
  path: '/users',
  parameters: [...],
  responses: [{ statusCode: 200, description: 'Success' }],
  createdAt: new Date(),
  updatedAt: new Date(),
};
```

### 3. EnvironmentConfig
Represents API environment configuration (dev, staging, production):
- **baseUrl**: API endpoint base URL
- **headers**: Default request headers
- **auth**: Authentication details (basic, bearer, OAuth2, API key)
- **requestTimeout, retryCount**: Execution configuration
- **proxy, tlsVerify**: Network configuration
- **rateLimit**: Rate limiting rules

```typescript
import type { EnvironmentConfig } from '@domain/models/EnvironmentConfig';

const devEnv: EnvironmentConfig = {
  id: 'env-dev',
  name: 'development',
  baseUrl: 'http://localhost:3000',
  headers: { 'X-API-Key': 'dev-key' },
  auth: {
    type: 'bearer',
    token: 'dev-token',
    scheme: 'Bearer',
  },
  createdAt: new Date(),
  updatedAt: new Date(),
};
```

### 4. TestCaseDefinition
Represents a single test case to generate and execute:
- **testType**: happy-path, negative, validation, boundary, performance, security, integration
- **payloadStrategy**: minimal, complete, random, edge-case, null, invalid-type, oversized
- **pathParameters, queryParameters, headers, body**: Request details
- **expectedStatusCode**: Expected HTTP response code
- **assertions**: Validation rules for the response

```typescript
import type { TestCaseDefinition } from '@domain/models/TestCaseDefinition';

const testCase: TestCaseDefinition = {
  id: 'test-get-users-200',
  operationId: 'get-users-list',
  specId: 'spec-123',
  name: 'Get users returns 200 OK',
  testType: 'happy-path',
  payloadStrategy: 'minimal',
  expectedStatusCode: 200,
  assertions: [
    { type: 'status-code', target: 'status', operator: 'equals', expectedValue: 200 },
  ],
  tags: ['smoke', 'regression'],
  priority: 'high',
  createdAt: new Date(),
  updatedAt: new Date(),
};
```

### 5. RunPlan
Represents a plan for executing tests:
- **specId, environmentId**: What to test and where
- **testCaseDefinitions**: Which tests to run
- **executionMode**: sequential, parallel, or batch
- **variables, globals**: Test variables and global context
- **continueOnFailure**: Whether to stop at first failure

```typescript
import type { RunPlan } from '@domain/models/RunPlan';

const plan: RunPlan = {
  id: 'plan-123',
  specId: 'spec-123',
  environmentId: 'env-dev',
  name: 'Smoke tests for Pet Store API',
  testCaseDefinitions: [...],
  totalTestCases: 5,
  executionMode: 'parallel',
  parallelism: 3,
  continueOnFailure: false,
  createdAt: new Date(),
  updatedAt: new Date(),
};
```

### 6. RunReport
Represents complete test execution results:
- **summary**: Aggregated statistics (passed, failed, duration, response times)
- **testResults**: Individual test outcome details
- **status**: Overall run status (passed, failed, partial, errored)
- **errors**: Any critical errors encountered

```typescript
import type { RunReport } from '@domain/models/RunReport';

const report: RunReport = {
  id: 'report-123',
  runPlanId: 'plan-123',
  specId: 'spec-123',
  environmentId: 'env-dev',
  startedAt: new Date(),
  completedAt: new Date(),
  durationMs: 5432,
  summary: {
    totalTests: 5,
    passedTests: 4,
    failedTests: 1,
    skippedTests: 0,
    erroredTests: 0,
    passRate: 80,
    failureRate: 20,
    averageResponseTime: 145,
    minResponseTime: 89,
    maxResponseTime: 312,
    totalRequests: 5,
    totalErrors: 1,
    totalAssertions: 10,
    failedAssertions: 1,
  },
  testResults: [...],
  status: 'failed',
  errors: [],
};
```

### 7. PayloadTemplate
Represents a template for generating request payloads:
- **schema**: JSON Schema for the payload
- **examples**: Pre-defined example payloads
- **generationRules**: Rules for generating values for each field

## Repository Interfaces

Repositories define contracts for data persistence. They enable the domain layer to be completely independent of storage implementation.

### SpecRepository
```typescript
export interface SpecRepository {
  create(spec: NormalizedSpec): Promise<NormalizedSpec>;
  findById(specId: string): Promise<NormalizedSpec | null>;
  findByName(name: string): Promise<NormalizedSpec | null>;
  findAll(): Promise<NormalizedSpec[]>;
  findBy(filter: SpecFilter): Promise<NormalizedSpec[]>;
  update(specId: string, updates: Partial<NormalizedSpec>): Promise<NormalizedSpec>;
  delete(specId: string): Promise<void>;
  exists(specId: string): Promise<boolean>;
  count(): Promise<number>;
  findOperations(specId: string, filter?: OperationFilter): Promise<Operation[]>;
  findOperation(specId: string, operationId: string): Promise<Operation | null>;
}
```

### EnvironmentRepository
```typescript
export interface EnvironmentRepository {
  create(env: EnvironmentConfig): Promise<EnvironmentConfig>;
  findById(envId: string): Promise<EnvironmentConfig | null>;
  findByName(name: string): Promise<EnvironmentConfig | null>;
  findAll(): Promise<EnvironmentConfig[]>;
  findBy(filter: EnvironmentFilter): Promise<EnvironmentConfig[]>;
  update(envId: string, updates: Partial<EnvironmentConfig>): Promise<EnvironmentConfig>;
  delete(envId: string): Promise<void>;
  exists(envId: string): Promise<boolean>;
  count(): Promise<number>;
  getDefault(): Promise<EnvironmentConfig | null>;
  setDefault(envId: string): Promise<void>;
}
```

### RunRepository
```typescript
export interface RunRepository {
  createPlan(plan: RunPlan): Promise<RunPlan>;
  findPlanById(planId: string): Promise<RunPlan | null>;
  findAllPlans(): Promise<RunPlan[]>;
  findPlansBy(filter: RunPlanFilter): Promise<RunPlan[]>;
  updatePlan(planId: string, updates: Partial<RunPlan>): Promise<RunPlan>;
  deletePlan(planId: string): Promise<void>;
  
  createReport(report: RunReport): Promise<RunReport>;
  findReportById(reportId: string): Promise<RunReport | null>;
  findAllReports(): Promise<RunReport[]>;
  findReportsBy(filter: RunReportFilter): Promise<RunReport[]>;
  findReportsByPlan(planId: string): Promise<RunReport[]>;
  findReportsBySpec(specId: string): Promise<RunReport[]>;
  updateReport(reportId: string, updates: Partial<RunReport>): Promise<RunReport>;
  deleteReport(reportId: string): Promise<void>;
  getLatestReport(planId: string): Promise<RunReport | null>;
}
```

## Using Domain Models

### Import from Domain
```typescript
import type {
  NormalizedSpec,
  Operation,
  EnvironmentConfig,
  TestCaseDefinition,
  RunPlan,
  RunReport,
} from '@domain';

import type {
  SpecRepository,
  EnvironmentRepository,
  RunRepository,
} from '@domain';
```

### Create Domain Objects
```typescript
const spec: NormalizedSpec = {
  id: 'api-spec-1',
  title: 'My API',
  version: '1.0.0',
  servers: [{ url: 'https://api.example.com' }],
  operations: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};
```

## Key Design Decisions

1. **Pure TypeScript Types**: All models are defined as TypeScript `interface`s, not classes. This keeps them lightweight and framework-agnostic.

2. **No External Dependencies**: The domain layer imports only from Node.js built-ins and internal domain modules.

3. **Repository Pattern**: Data persistence is abstracted behind repository interfaces, allowing different implementations (in-memory, database, API, etc.) without changing domain code.

4. **Immutability Contract**: Models should be treated as immutable. Updates return new instances rather than modifying existing ones.

5. **Composability**: Models are small and focused, combining to form larger domain concepts (e.g., Operation contains Parameters which contain Schemas).

## Next Phase

**Phase 3: Repository In-Memory Implementation**

Will implement in-memory versions of all repository interfaces for development and testing:
- `SpecRepositoryMemory.ts`
- `EnvironmentRepositoryMemory.ts`
- `RunRepositoryMemory.ts`

These implementations will store data in memory (using Maps/Arrays) and will be later replaced with database implementations in Phase 12.

## Testing

Domain models can be tested with pure unit tests since they have no dependencies:

```typescript
describe('RunReport', () => {
  it('should calculate pass rate correctly', () => {
    const report: RunReport = {
      // ...
      summary: {
        totalTests: 10,
        passedTests: 8,
        failedTests: 2,
        passRate: 80,
        // ...
      },
    };
    expect(report.summary.passRate).toBe(80);
  });
});
```

---

**Status**: ✅ Phase 2 Complete
- All domain models created
- All repository interfaces defined
- Zero external dependencies
- TypeScript compilation passing
- Ready for Phase 3 (In-Memory Repository Implementation)
