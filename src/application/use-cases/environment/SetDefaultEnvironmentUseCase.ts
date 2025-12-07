/**
 * SetDefaultEnvironmentUseCase
 * Sets the default environment for test execution.
 */

import type { EnvironmentRepository } from '../../../domain/repositories/EnvironmentRepository';

export interface SetDefaultEnvironmentInput {
  envId: string;
}

export interface SetDefaultEnvironmentOutput {
  envId: string;
  envName: string;
  message: string;
}

export class SetDefaultEnvironmentUseCase {
  constructor(private environmentRepository: EnvironmentRepository) {}

  async execute(input: SetDefaultEnvironmentInput): Promise<SetDefaultEnvironmentOutput> {
    // Verify environment exists
    const env = await this.environmentRepository.findById(input.envId);
    if (!env) {
      throw new Error(`Environment with id ${input.envId} not found`);
    }

    // Set as default
    await this.environmentRepository.setDefault(input.envId);

    return {
      envId: env.id,
      envName: env.name,
      message: `Environment "${env.name}" is now the default`,
    };
  }
}
