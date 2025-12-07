/**
 * DeleteEnvironmentUseCase
 * Deletes an API environment configuration.
 */

import type { EnvironmentRepository } from '../../../domain/repositories/EnvironmentRepository';

export interface DeleteEnvironmentInput {
  envId: string;
}

export interface DeleteEnvironmentOutput {
  id: string;
  name: string;
  message: string;
}

export class DeleteEnvironmentUseCase {
  constructor(private environmentRepository: EnvironmentRepository) {}

  async execute(input: DeleteEnvironmentInput): Promise<DeleteEnvironmentOutput> {
    // Verify environment exists
    const env = await this.environmentRepository.findById(input.envId);
    if (!env) {
      throw new Error(`Environment with id ${input.envId} not found`);
    }

    // Delete the environment
    await this.environmentRepository.delete(input.envId);

    return {
      id: env.id,
      name: env.name,
      message: `Successfully deleted environment: ${env.name}`,
    };
  }
}
