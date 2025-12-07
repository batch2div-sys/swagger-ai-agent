/**
 * PayloadTemplate
 * Represents a template for generating request payloads for API operations.
 * Used by the test generation engine to create realistic test data.
 */

import type { Schema } from './Operation';

export interface PayloadTemplate {
  id: string;
  operationId: string;
  
  // Schema information
  schema: Schema;
  
  // Sample data and examples
  examples: PayloadExample[];
  
  // Generation rules
  generationRules: GenerationRule[];
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

export interface PayloadExample {
  name: string;
  description?: string;
  value: unknown;
  strategy: PayloadStrategy;
  useCase?: string;
}

export type PayloadStrategy =
  | 'minimal'          // Minimal valid payload
  | 'complete'         // All fields populated
  | 'random'           // Random valid data
  | 'edge-case'        // Edge case values
  | 'null'             // Null/empty values
  | 'invalid-type'     // Type mismatches
  | 'oversized'        // Oversized payloads
  | 'custom';          // Custom user-provided

export interface GenerationRule {
  fieldPath: string; // JSONPath to the field
  strategy: FieldGenerationStrategy;
  value?: unknown;
  min?: number;
  max?: number;
  format?: string;
  enum?: unknown[];
  pattern?: string;
  length?: number;
  minLength?: number;
  maxLength?: number;
}

export type FieldGenerationStrategy =
  | 'faker'            // Use Faker.js
  | 'random'           // Random value within constraints
  | 'sequential'       // Sequential values
  | 'enum'             // Pick from enum
  | 'constant'         // Use constant value
  | 'null'             // Use null
  | 'omit'             // Omit the field
  | 'timestamp'        // Use current timestamp
  | 'uuid'             // Generate UUID
  | 'regex';           // Generate from regex pattern

/**
 * PayloadGenerator
 * Generates actual payload values based on templates and rules
 */
export interface PayloadGenerator {
  generate(template: PayloadTemplate, strategy: PayloadStrategy): Promise<unknown>;
  generateExample(example: PayloadExample): Promise<unknown>;
  validate(payload: unknown, schema: Schema): boolean;
}

/**
 * FieldValueGenerator
 * Generates values for individual fields
 */
export interface FieldValueGenerator {
  generate(rule: GenerationRule, schema: Schema): unknown;
  generateFaker(fieldName: string, fieldType: string): unknown;
  generateRandom(min?: number, max?: number): unknown;
  generateEnum(values: unknown[]): unknown;
  generateFromRegex(pattern: string): string;
}
