/**
 * ImportSpecUseCase
 * Orchestrates importing and normalizing an OpenAPI specification.
 * Validates the spec and persists it using the SpecRepository.
 */

import type { NormalizedSpec } from '../../../domain/models/NormalizedSpec';
import type { SpecRepository } from '../../../domain/repositories/SpecRepository';

export interface ImportSpecInput {
  title: string;
  version: string;
  description?: string;
  openApiSpec: unknown; // Raw OpenAPI JSON/YAML
}

export interface ImportSpecOutput {
  id: string;
  title: string;
  version: string;
  operationCount: number;
  message: string;
}

export class ImportSpecUseCase {
  constructor(private specRepository: SpecRepository) {}

  async execute(input: ImportSpecInput): Promise<ImportSpecOutput> {
    // Validate input
    if (!input.title || !input.version) {
      throw new Error('Title and version are required');
    }

    // TODO: In Phase 5, integrate OpenAPI parser to normalize the spec
    // For now, create a minimal spec structure
    const normalizedSpec: NormalizedSpec = {
      id: this.generateSpecId(input.title, input.version),
      title: input.title,
      version: input.version,
      description: input.description,
      servers: [],
      operations: [],
      tags: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Check if spec already exists
    const existingSpec = await this.specRepository.findById(normalizedSpec.id);
    if (existingSpec) {
      throw new Error(
        `Specification with id ${normalizedSpec.id} already exists. Use update instead.`
      );
    }

    // Persist the normalized spec
    const created = await this.specRepository.create(normalizedSpec);

    return {
      id: created.id,
      title: created.title,
      version: created.version,
      operationCount: created.operations.length,
      message: `Successfully imported specification: ${created.title} v${created.version}`,
    };
  }

  private generateSpecId(title: string, version: string): string {
    // Generate a URL-safe ID from title and version
    const titlePart = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const versionPart = version.replace(/\./g, '-');
    return `${titlePart}-${versionPart}`;
  }
}
