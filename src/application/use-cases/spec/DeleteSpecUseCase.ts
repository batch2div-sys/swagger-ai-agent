/**
 * DeleteSpecUseCase
 * Deletes a specification and all associated operations.
 */

import type { SpecRepository } from '../../../domain/repositories/SpecRepository';

export interface DeleteSpecInput {
  specId: string;
}

export interface DeleteSpecOutput {
  id: string;
  title: string;
  message: string;
}

export class DeleteSpecUseCase {
  constructor(private specRepository: SpecRepository) {}

  async execute(input: DeleteSpecInput): Promise<DeleteSpecOutput> {
    // Verify spec exists
    const spec = await this.specRepository.findById(input.specId);
    if (!spec) {
      throw new Error(`Specification with id ${input.specId} not found`);
    }

    // Delete the spec
    await this.specRepository.delete(input.specId);

    return {
      id: spec.id,
      title: spec.title,
      message: `Successfully deleted specification: ${spec.title}`,
    };
  }
}
