/**
 * Domain Layer - Index
 * Exports all domain models and repository interfaces
 */

// Models
export type {
  NormalizedSpec,
  Server,
  ServerVariable,
  Tag,
  ExternalDocumentation,
  SecurityScheme,
  OAuth2Flows,
  OAuth2Flow,
} from './models/NormalizedSpec';

export type {
  Operation,
  Parameter,
  RequestBody,
  MediaType,
  Example,
  Response,
  Header,
  Schema,
  SecurityRequirement,
} from './models/Operation';

export type {
  EnvironmentConfig,
  AuthConfig,
  ProxyConfig,
  RateLimitConfig,
} from './models/EnvironmentConfig';

export type {
  TestCaseDefinition,
  TestType,
  PayloadStrategy,
  Assertion,
  AssertionType,
  AssertionOperator,
} from './models/TestCaseDefinition';

export type {
  RunPlan,
  RunPlanExecutionContext,
  ExecutionMode,
  RetryPolicy,
} from './models/RunPlan';

export type {
  RunReport,
  RunSummary,
  TestResult,
  TestStatus,
  RequestDetails,
  ResponseDetails,
  AssertionResult,
  TestError,
  RunStatus,
  RunError,
  RunReportStats,
} from './models/RunReport';

export type {
  PayloadTemplate,
  PayloadExample,
  GenerationRule,
  FieldGenerationStrategy,
  PayloadGenerator,
  FieldValueGenerator,
} from './models/PayloadTemplate';

// Repositories
export type {
  SpecRepository,
  SpecFilter,
  OperationFilter,
} from './repositories/SpecRepository';

export type {
  EnvironmentRepository,
  EnvironmentFilter,
} from './repositories/EnvironmentRepository';

export type {
  RunRepository,
  RunPlanFilter,
  RunReportFilter,
} from './repositories/RunRepository';
