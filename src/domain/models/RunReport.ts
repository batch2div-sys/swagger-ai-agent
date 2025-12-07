/**
 * RunReport
 * Represents the complete results of a test run execution.
 * This is generated after all tests in a RunPlan have been executed.
 */

export interface RunReport {
  id: string;
  runPlanId: string;
  specId: string;
  environmentId: string;
  
  // Execution timeline
  startedAt: Date;
  completedAt: Date;
  durationMs: number;
  
  // Summary statistics
  summary: RunSummary;
  
  // Individual test results
  testResults: TestResult[];
  
  // Overall status
  status: RunStatus;
  
  // Error information
  errors?: RunError[];
  
  // Metadata
  executedBy?: string;
  environment?: Record<string, unknown>;
}

export interface RunSummary {
  totalTests: number;
  passedTests: number;
  failedTests: number;
  skippedTests: number;
  erroredTests: number;
  
  passRate: number; // 0-100
  failureRate: number; // 0-100
  
  averageResponseTime: number; // milliseconds
  minResponseTime: number;
  maxResponseTime: number;
  
  totalRequests: number;
  totalErrors: number;
  totalAssertions: number;
  failedAssertions: number;
}

export interface TestResult {
  id: string;
  testCaseId: string;
  operationId: string;
  
  // Execution details
  startedAt: Date;
  completedAt: Date;
  durationMs: number;
  
  // Request/Response
  request: RequestDetails;
  response: ResponseDetails;
  
  // Status
  status: TestStatus;
  
  // Assertions
  assertions: AssertionResult[];
  
  // Errors
  error?: TestError;
}

export type TestStatus = 'passed' | 'failed' | 'skipped' | 'errored';

export interface RequestDetails {
  method: string;
  url: string;
  headers: Record<string, string>;
  body?: unknown;
  queryParameters?: Record<string, string>;
}

export interface ResponseDetails {
  statusCode: number;
  statusText: string;
  headers: Record<string, string>;
  body?: unknown;
  size: number; // bytes
  time: number; // milliseconds
}

export interface AssertionResult {
  id: string;
  type: string;
  target: string;
  operator: string;
  expectedValue?: unknown;
  actualValue?: unknown;
  passed: boolean;
  message?: string;
}

export interface TestError {
  code: string;
  message: string;
  stack?: string;
  details?: Record<string, unknown>;
}

export type RunStatus = 'passed' | 'failed' | 'partial' | 'errored';

export interface RunError {
  code: string;
  message: string;
  severity: 'warning' | 'error' | 'critical';
  timestamp: Date;
  details?: Record<string, unknown>;
}

/**
 * RunReportStats
 * Additional statistics that can be derived from a RunReport
 */
export interface RunReportStats {
  successfulOperations: number;
  failedOperations: number;
  operationsWithErrors: number;
  
  slowestTests: TestResult[];
  fastestTests: TestResult[];
  mostCommonFailures: string[];
  
  statisticalData: {
    p50ResponseTime: number;
    p95ResponseTime: number;
    p99ResponseTime: number;
  };
}
