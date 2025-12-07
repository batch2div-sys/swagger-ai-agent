/**
 * QuerySpecsUseCase
 * Retrieves and filters specifications with pagination support.
 */

import type { NormalizedSpec } from '../../../domain/models/NormalizedSpec';
import type { SpecRepository, SpecFilter } from '../../../domain/repositories/SpecRepository';

export interface QuerySpecsInput {
  title?: string;
  version?: string;
  limit?: number;
  offset?: number;
}

export interface QuerySpecsOutput {
  specs: Array<{
    id: string;
    title: string;
    version: string;
    operationCount: number;
    tags: string[];
  }>;
  total: number;
  limit: number;
  offset: number;
}

export class QuerySpecsUseCase {
  constructor(private specRepository: SpecRepository) {}

  async execute(input: QuerySpecsInput): Promise<QuerySpecsOutput> {
    const filter: SpecFilter = {
      title: input.title,
      version: input.version,
      limit: input.limit || 10,
      offset: input.offset || 0,
    };

    const specs = await this.specRepository.findBy(filter);
    const total = await this.specRepository.count();

    return {
      specs: specs.map(spec => ({
        id: spec.id,
        title: spec.title,
        version: spec.version,
        operationCount: spec.operations.length,
        tags: (spec.tags || []).map(t => t.name),
      })),
      total,
      limit: filter.limit || 10,
      offset: filter.offset || 0,
    };
  }
}
