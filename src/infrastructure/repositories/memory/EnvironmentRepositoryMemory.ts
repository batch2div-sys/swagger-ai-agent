/**
 * EnvironmentRepositoryMemory
 * In-memory implementation of EnvironmentRepository interface.
 * Used for development and testing. Will be replaced with database implementation in Phase 12.
 */

import type { EnvironmentConfig } from '../../../domain/models/EnvironmentConfig';
import type { EnvironmentRepository, EnvironmentFilter } from '../../../domain/repositories/EnvironmentRepository';

export class EnvironmentRepositoryMemory implements EnvironmentRepository {
  private environments = new Map<string, EnvironmentConfig>();
  private defaultEnvId: string | null = null;

  async create(env: EnvironmentConfig): Promise<EnvironmentConfig> {
    this.environments.set(env.id, env);
    
    // Set as default if it's the first one
    if (this.defaultEnvId === null) {
      this.defaultEnvId = env.id;
    }

    return env;
  }

  async findById(envId: string): Promise<EnvironmentConfig | null> {
    return this.environments.get(envId) ?? null;
  }

  async findByName(name: string): Promise<EnvironmentConfig | null> {
    for (const env of this.environments.values()) {
      if (env.name === name) {
        return env;
      }
    }
    return null;
  }

  async findAll(): Promise<EnvironmentConfig[]> {
    return Array.from(this.environments.values());
  }

  async findBy(filter: EnvironmentFilter): Promise<EnvironmentConfig[]> {
    let results = Array.from(this.environments.values());

    if (filter.name) {
      results = results.filter(env => env.name.includes(filter.name!));
    }

    if (filter.createdAfter) {
      results = results.filter(env => env.createdAt >= filter.createdAfter!);
    }

    if (filter.createdBefore) {
      results = results.filter(env => env.createdAt <= filter.createdBefore!);
    }

    // Apply pagination
    const offset = filter.offset || 0;
    const limit = filter.limit || results.length;
    return results.slice(offset, offset + limit);
  }

  async update(envId: string, updates: Partial<EnvironmentConfig>): Promise<EnvironmentConfig> {
    const env = this.environments.get(envId);
    if (!env) {
      throw new Error(`Environment with id ${envId} not found`);
    }

    const updated: EnvironmentConfig = {
      ...env,
      ...updates,
      id: env.id, // Never update ID
      createdAt: env.createdAt, // Never update creation time
    };

    this.environments.set(envId, updated);
    return updated;
  }

  async delete(envId: string): Promise<void> {
    this.environments.delete(envId);
    
    // Clear default if deleted environment was default
    if (this.defaultEnvId === envId) {
      this.defaultEnvId = this.environments.size > 0 
        ? Array.from(this.environments.keys())[0]
        : null;
    }
  }

  async exists(envId: string): Promise<boolean> {
    return this.environments.has(envId);
  }

  async count(): Promise<number> {
    return this.environments.size;
  }

  async getDefault(): Promise<EnvironmentConfig | null> {
    if (!this.defaultEnvId) {
      return null;
    }
    return this.environments.get(this.defaultEnvId) ?? null;
  }

  async setDefault(envId: string): Promise<void> {
    if (!this.environments.has(envId)) {
      throw new Error(`Environment with id ${envId} not found`);
    }
    this.defaultEnvId = envId;
  }
}
