/**
 * CreateRunPlanUseCase
 * Creates an execution plan for running tests against a specific API specification and environment.
 */

import type { RunRepository } from '../../../domain/repositories/RunRepository';
import type { SpecRepository } from '../../../domain/repositories/SpecRepository';
import type { EnvironmentRepository } from '../../../domain/repositories/EnvironmentRepository';
import type { RunPlan, TestCaseDefinition } from '../../../domain';

export interface CreateRunPlanInput {
  specId: string;
  environmentId: string;
  name: string;
  description?: string;
  testCaseIds?: string[]; // Specific test case IDs to include; if omitted, create default test case per operation
  executionMode?: 'sequential' | 'parallel';
  parallelism?: number;
  continueOnFailure?: boolean;
}

export interface CreateRunPlanOutput {
  planId: string;
  specId: string;
  specTitle: string;
  environmentId: string;
  environmentName: string;
  planName: string;
  totalTestCases: number;
  executionMode: string;
  createdAt: Date;
}

export class CreateRunPlanUseCase {
  constructor(
    private runRepository: RunRepository,
    private specRepository: SpecRepository,
    private environmentRepository: EnvironmentRepository,
  ) {}

  async execute(input: CreateRunPlanInput): Promise<CreateRunPlanOutput> {
    // Verify spec exists
    const spec = await this.specRepository.findById(input.specId);
    if (!spec) {
      throw new Error(`Specification with id ${input.specId} not found`);
    }

    // Verify environment exists
    const env = await this.environmentRepository.findById(input.environmentId);
    if (!env) {
      throw new Error(`Environment with id ${input.environmentId} not found`);
    }

    // Generate default test case definitions from spec operations
    const testCaseDefinitions: TestCaseDefinition[] = spec.operations.map((op, idx) => ({
      id: `tc-${input.specId}-${op.operationId}-${idx}`,
      operationId: op.operationId || `op-${idx}`,
      specId: input.specId,
      name: `${op.method} ${op.path}`,
      description: op.description,
      testType: 'happy-path',
      payloadStrategy: 'minimal',
      expectedStatusCode: 200,
      assertions: [],
      tags: op.tags || [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    // Create run plan
    const planId = this.generatePlanId();
    const now = new Date();
    const runPlan: RunPlan = {
      id: planId,
      specId: input.specId,
      environmentId: input.environmentId,
      name: input.name,
      description: input.description,
      testCaseDefinitions,
      totalTestCases: testCaseDefinitions.length,
      executionMode: input.executionMode || 'sequential',
      parallelism: input.parallelism || 1,
      continueOnFailure: input.continueOnFailure ?? true,
      createdAt: now,
      updatedAt: now,
    };

    await this.runRepository.createPlan(runPlan);

    return {
      planId: runPlan.id,
      specId: spec.id,
      specTitle: spec.title,
      environmentId: env.id,
      environmentName: env.name,
      planName: runPlan.name,
      totalTestCases: runPlan.totalTestCases,
      executionMode: runPlan.executionMode,
      createdAt: runPlan.createdAt,
    };
  }

  private generatePlanId(): string {
    return `plan-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
