/**
 * SpecRepositoryMemory
 * In-memory implementation of SpecRepository interface.
 * Used for development and testing. Will be replaced with database implementation in Phase 12.
 */

import type { NormalizedSpec } from '../../../domain/models/NormalizedSpec';
import type { Operation } from '../../../domain/models/Operation';
import type { SpecRepository, SpecFilter, OperationFilter } from '../../../domain/repositories/SpecRepository';

export class SpecRepositoryMemory implements SpecRepository {
  private specs = new Map<string, NormalizedSpec>();
  private operationsBySpec = new Map<string, Map<string, Operation>>();

  async create(spec: NormalizedSpec): Promise<NormalizedSpec> {
    this.specs.set(spec.id, spec);
    
    // Index operations by spec
    const operationsMap = new Map<string, Operation>();
    spec.operations.forEach(op => {
      operationsMap.set(op.id, op);
    });
    this.operationsBySpec.set(spec.id, operationsMap);

    return spec;
  }

  async findById(specId: string): Promise<NormalizedSpec | null> {
    return this.specs.get(specId) ?? null;
  }

  async findByName(name: string): Promise<NormalizedSpec | null> {
    for (const spec of this.specs.values()) {
      if (spec.title === name) {
        return spec;
      }
    }
    return null;
  }

  async findAll(): Promise<NormalizedSpec[]> {
    return Array.from(this.specs.values());
  }

  async findBy(filter: SpecFilter): Promise<NormalizedSpec[]> {
    let results = Array.from(this.specs.values());

    if (filter.title) {
      results = results.filter(spec => spec.title.includes(filter.title!));
    }

    if (filter.version) {
      results = results.filter(spec => spec.version === filter.version);
    }

    if (filter.createdAfter) {
      results = results.filter(spec => spec.createdAt >= filter.createdAfter!);
    }

    if (filter.createdBefore) {
      results = results.filter(spec => spec.createdAt <= filter.createdBefore!);
    }

    if (filter.tags && filter.tags.length > 0) {
      results = results.filter(spec => {
        const specTags = (spec.tags || []).map(t => t.name);
        return filter.tags!.some(tag => specTags.includes(tag));
      });
    }

    // Apply pagination
    const offset = filter.offset || 0;
    const limit = filter.limit || results.length;
    return results.slice(offset, offset + limit);
  }

  async update(specId: string, updates: Partial<NormalizedSpec>): Promise<NormalizedSpec> {
    const spec = this.specs.get(specId);
    if (!spec) {
      throw new Error(`Specification with id ${specId} not found`);
    }

    const updated: NormalizedSpec = {
      ...spec,
      ...updates,
      id: spec.id, // Never update ID
      createdAt: spec.createdAt, // Never update creation time
    };

    this.specs.set(specId, updated);
    
    // Update operations index if operations were updated
    if (updates.operations) {
      const operationsMap = new Map<string, Operation>();
      updated.operations.forEach(op => {
        operationsMap.set(op.id, op);
      });
      this.operationsBySpec.set(specId, operationsMap);
    }

    return updated;
  }

  async delete(specId: string): Promise<void> {
    this.specs.delete(specId);
    this.operationsBySpec.delete(specId);
  }

  async exists(specId: string): Promise<boolean> {
    return this.specs.has(specId);
  }

  async count(): Promise<number> {
    return this.specs.size;
  }

  async findOperations(specId: string, filter?: OperationFilter): Promise<Operation[]> {
    const operationsMap = this.operationsBySpec.get(specId);
    if (!operationsMap) {
      return [];
    }

    let results = Array.from(operationsMap.values());

    if (filter) {
      if (filter.method) {
        results = results.filter(op => op.method === filter.method);
      }

      if (filter.path) {
        results = results.filter(op => op.path === filter.path || op.path.includes(filter.path!));
      }

      if (filter.tags && filter.tags.length > 0) {
        results = results.filter(op =>
          filter.tags!.some(tag => op.tags.includes(tag))
        );
      }

      if (filter.deprecated !== undefined) {
        results = results.filter(op => op.deprecated === filter.deprecated);
      }

      // Apply pagination
      const offset = filter.offset || 0;
      const limit = filter.limit || results.length;
      return results.slice(offset, offset + limit);
    }

    return results;
  }

  async findOperation(specId: string, operationId: string): Promise<Operation | null> {
    const operationsMap = this.operationsBySpec.get(specId);
    if (!operationsMap) {
      return null;
    }
    return operationsMap.get(operationId) ?? null;
  }
}
