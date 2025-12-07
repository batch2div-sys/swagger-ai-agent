/**
 * TestCaseDefinition
 * Represents a single test case to be generated and executed.
 * Defines what should be tested and how.
 */

export interface TestCaseDefinition {
  id: string;
  operationId: string;
  specId: string;
  
  // Test identification
  name: string;
  description?: string;
  
  // Test type and strategy
  testType: TestType;
  payloadStrategy: PayloadStrategy;
  
  // Request configuration
  pathParameters?: Record<string, unknown>;
  queryParameters?: Record<string, unknown>;
  headers?: Record<string, string>;
  body?: unknown;
  
  // Expected response
  expectedStatusCode: number | number[];
  expectedBodySchema?: Schema;
  expectedHeaders?: Record<string, string>;
  
  // Assertions
  assertions: Assertion[];
  
  // Tags and metadata
  tags: string[];
  priority?: 'low' | 'medium' | 'high' | 'critical';
  skip?: boolean;
  timeout?: number; // milliseconds
  
  createdAt: Date;
  updatedAt: Date;
}

export type TestType = 
  | 'happy-path'       // Happy path / success case
  | 'negative'         // Error cases
  | 'validation'       // Input validation
  | 'boundary'         // Boundary conditions
  | 'performance'      // Performance testing
  | 'security'         // Security testing
  | 'integration';     // Integration testing

export type PayloadStrategy = 
  | 'minimal'          // Minimal valid payload
  | 'complete'         // All fields populated
  | 'random'           // Random valid data
  | 'edge-case'        // Edge case values
  | 'null'             // Null/empty values
  | 'invalid-type'     // Type mismatches
  | 'oversized'        // Oversized payloads
  | 'custom';          // Custom user-provided

export interface Schema {
  type?: string;
  properties?: Record<string, Schema>;
  items?: Schema;
  required?: string[];
  additionalProperties?: boolean;
  [key: string]: unknown;
}

export interface Assertion {
  type: AssertionType;
  target: string; // JSONPath or property name
  operator: AssertionOperator;
  expectedValue?: unknown;
  actualValue?: unknown; // Set during test execution
  passed?: boolean; // Set during test execution
}

export type AssertionType = 
  | 'status-code'
  | 'header'
  | 'body-json'
  | 'body-text'
  | 'response-time'
  | 'content-type'
  | 'custom';

export type AssertionOperator = 
  | 'equals'
  | 'not-equals'
  | 'contains'
  | 'not-contains'
  | 'matches-regex'
  | 'greater-than'
  | 'less-than'
  | 'exists'
  | 'not-exists'
  | 'array-contains'
  | 'array-length';
