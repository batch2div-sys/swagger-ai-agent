/**
 * UpdateEnvironmentUseCase
 * Updates an existing API environment configuration.
 */

import type { EnvironmentConfig } from '../../../domain/models/EnvironmentConfig';
import type { EnvironmentRepository } from '../../../domain/repositories/EnvironmentRepository';

export interface UpdateEnvironmentInput {
  envId: string;
  name?: string;
  baseUrl?: string;
  headers?: Record<string, string>;
  description?: string;
}

export interface UpdateEnvironmentOutput {
  id: string;
  name: string;
  baseUrl: string;
  message: string;
}

export class UpdateEnvironmentUseCase {
  constructor(private environmentRepository: EnvironmentRepository) {}

  async execute(input: UpdateEnvironmentInput): Promise<UpdateEnvironmentOutput> {
    // Verify environment exists
    const env = await this.environmentRepository.findById(input.envId);
    if (!env) {
      throw new Error(`Environment with id ${input.envId} not found`);
    }

    // Validate new baseUrl if provided
    if (input.baseUrl) {
      try {
        new URL(input.baseUrl);
      } catch {
        throw new Error('Invalid baseUrl format');
      }
    }

    // Check if new name conflicts with existing environment
    if (input.name && input.name !== env.name) {
      const existing = await this.environmentRepository.findByName(input.name);
      if (existing) {
        throw new Error(`Environment with name "${input.name}" already exists`);
      }
    }

    // Update environment
    const updates: Partial<EnvironmentConfig> = {
      name: input.name,
      baseUrl: input.baseUrl,
      headers: input.headers,
      description: input.description,
      updatedAt: new Date(),
    };

    const updated = await this.environmentRepository.update(input.envId, updates);

    return {
      id: updated.id,
      name: updated.name,
      baseUrl: updated.baseUrl,
      message: `Successfully updated environment: ${updated.name}`,
    };
  }
}
