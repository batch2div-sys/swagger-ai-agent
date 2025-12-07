/**
 * CreateEnvironmentUseCase
 * Creates a new API environment configuration.
 */

import type { EnvironmentConfig } from '../../../domain/models/EnvironmentConfig';
import type { EnvironmentRepository } from '../../../domain/repositories/EnvironmentRepository';

export interface CreateEnvironmentInput {
  name: string;
  baseUrl: string;
  headers?: Record<string, string>;
  description?: string;
  auth?: {
    type: string;
    token?: string;
    username?: string;
    password?: string;
  };
}

export interface CreateEnvironmentOutput {
  id: string;
  name: string;
  baseUrl: string;
  message: string;
}

export class CreateEnvironmentUseCase {
  constructor(private environmentRepository: EnvironmentRepository) {}

  async execute(input: CreateEnvironmentInput): Promise<CreateEnvironmentOutput> {
    // Validate input
    if (!input.name || !input.baseUrl) {
      throw new Error('Name and baseUrl are required');
    }

    // Validate URL format
    try {
      new URL(input.baseUrl);
    } catch {
      throw new Error('Invalid baseUrl format');
    }

    // Check if environment with same name already exists
    const existing = await this.environmentRepository.findByName(input.name);
    if (existing) {
      throw new Error(`Environment with name "${input.name}" already exists`);
    }

    // Create environment
    const env: EnvironmentConfig = {
      id: this.generateEnvId(input.name),
      name: input.name,
      baseUrl: input.baseUrl,
      headers: input.headers || {},
      description: input.description,
      auth: input.auth ? {
        type: (input.auth.type || 'none') as 'none' | 'basic' | 'bearer' | 'apikey' | 'oauth2' | 'custom',
        token: input.auth.token,
        username: input.auth.username,
        password: input.auth.password,
      } : undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const created = await this.environmentRepository.create(env);

    return {
      id: created.id,
      name: created.name,
      baseUrl: created.baseUrl,
      message: `Successfully created environment: ${created.name}`,
    };
  }

  private generateEnvId(name: string): string {
    const timestamp = Date.now().toString(36);
    const namePart = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    return `${namePart}-${timestamp}`;
  }
}
