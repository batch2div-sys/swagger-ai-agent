/**
 * RunPlan
 * Represents a plan for executing tests against a specific API specification
 * and environment combination.
 */

import type { TestCaseDefinition } from './TestCaseDefinition';

export interface RunPlan {
  id: string; // Unique run plan identifier
  specId: string;
  environmentId: string;
  
  // Identification
  name: string;
  description?: string;
  
  // Test selection
  testCaseDefinitions: TestCaseDefinition[];
  totalTestCases: number;
  
  // Execution configuration
  executionMode: ExecutionMode;
  parallelism?: number; // Number of parallel test executions
  stopOnFirstFailure?: boolean;
  continueOnFailure: boolean;
  
  // Variables and templating
  variables?: Record<string, unknown>;
  globals?: Record<string, unknown>;
  
  // Scheduling
  scheduledFor?: Date;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
}

export type ExecutionMode = 
  | 'sequential'   // Run tests one by one
  | 'parallel'     // Run tests in parallel
  | 'batch';       // Run in batches

/**
 * RunPlanExecutionContext
 * Additional runtime context for executing a run plan
 */
export interface RunPlanExecutionContext {
  runPlanId: string;
  specId: string;
  environmentId: string;
  startedAt: Date;
  requestTimeout?: number;
  retryPolicy?: RetryPolicy;
}

export interface RetryPolicy {
  maxAttempts: number;
  backoffMultiplier: number;
  initialDelayMs: number;
  maxDelayMs: number;
  retryableStatusCodes: number[];
}
