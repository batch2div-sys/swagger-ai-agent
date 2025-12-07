/**
 * SpecRepository
 * Interface for persisting and retrieving NormalizedSpec objects.
 * Implementation will handle in-memory storage (Phase 1-2), then database (Phase 12+).
 */

import type { NormalizedSpec } from '../models/NormalizedSpec';
import type { Operation } from '../models/Operation';

export interface SpecRepository {
  /**
   * Create and store a new specification
   */
  create(spec: NormalizedSpec): Promise<NormalizedSpec>;

  /**
   * Retrieve a specification by ID
   */
  findById(specId: string): Promise<NormalizedSpec | null>;

  /**
   * Retrieve a specification by name
   */
  findByName(name: string): Promise<NormalizedSpec | null>;

  /**
   * Retrieve all specifications
   */
  findAll(): Promise<NormalizedSpec[]>;

  /**
   * Retrieve specifications matching a filter
   */
  findBy(filter: SpecFilter): Promise<NormalizedSpec[]>;

  /**
   * Update an existing specification
   */
  update(specId: string, updates: Partial<NormalizedSpec>): Promise<NormalizedSpec>;

  /**
   * Delete a specification
   */
  delete(specId: string): Promise<void>;

  /**
   * Check if a specification exists
   */
  exists(specId: string): Promise<boolean>;

  /**
   * Get the count of all specifications
   */
  count(): Promise<number>;

  /**
   * Find operations within a specification
   */
  findOperations(specId: string, filter?: OperationFilter): Promise<Operation[]>;

  /**
   * Find a specific operation within a specification
   */
  findOperation(specId: string, operationId: string): Promise<Operation | null>;
}

export interface SpecFilter {
  title?: string;
  version?: string;
  createdAfter?: Date;
  createdBefore?: Date;
  tags?: string[];
  limit?: number;
  offset?: number;
}

export interface OperationFilter {
  method?: string;
  path?: string;
  tags?: string[];
  deprecated?: boolean;
  limit?: number;
  offset?: number;
}
