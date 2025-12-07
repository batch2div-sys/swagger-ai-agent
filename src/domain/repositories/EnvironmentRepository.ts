/**
 * EnvironmentRepository
 * Interface for persisting and retrieving EnvironmentConfig objects.
 */

import type { EnvironmentConfig } from '../models/EnvironmentConfig';

export interface EnvironmentRepository {
  /**
   * Create and store a new environment configuration
   */
  create(env: EnvironmentConfig): Promise<EnvironmentConfig>;

  /**
   * Retrieve an environment by ID
   */
  findById(envId: string): Promise<EnvironmentConfig | null>;

  /**
   * Retrieve an environment by name
   */
  findByName(name: string): Promise<EnvironmentConfig | null>;

  /**
   * Retrieve all environments
   */
  findAll(): Promise<EnvironmentConfig[]>;

  /**
   * Retrieve environments matching a filter
   */
  findBy(filter: EnvironmentFilter): Promise<EnvironmentConfig[]>;

  /**
   * Update an existing environment
   */
  update(envId: string, updates: Partial<EnvironmentConfig>): Promise<EnvironmentConfig>;

  /**
   * Delete an environment
   */
  delete(envId: string): Promise<void>;

  /**
   * Check if an environment exists
   */
  exists(envId: string): Promise<boolean>;

  /**
   * Get the count of all environments
   */
  count(): Promise<number>;

  /**
   * Get the default environment (if any)
   */
  getDefault(): Promise<EnvironmentConfig | null>;

  /**
   * Set an environment as default
   */
  setDefault(envId: string): Promise<void>;
}

export interface EnvironmentFilter {
  name?: string;
  createdAfter?: Date;
  createdBefore?: Date;
  limit?: number;
  offset?: number;
}
