/**
 * GetRunStatusUseCase
 * Retrieves the current status and results of a test run (plan or report).
 */

import type { RunRepository } from '../../../domain/repositories/RunRepository';

export interface GetRunStatusInput {
  planId?: string;
  reportId?: string;
}

export interface GetRunStatusOutput {
  id: string;
  type: 'plan' | 'report';
  specId: string;
  environmentId: string;
  status: string;
  totalTests?: number;
  passedTests?: number;
  failedTests?: number;
  skippedTests?: number;
  durationMs?: number; // milliseconds
  startedAt?: Date;
  completedAt?: Date;
  details?: string;
}

export class GetRunStatusUseCase {
  constructor(private runRepository: RunRepository) {}

  async execute(input: GetRunStatusInput): Promise<GetRunStatusOutput> {
    if (input.planId) {
      const plan = await this.runRepository.findPlanById(input.planId);
      if (!plan) {
        throw new Error(`Run plan with id ${input.planId} not found`);
      }

      return {
        id: plan.id,
        type: 'plan',
        specId: plan.specId,
        environmentId: plan.environmentId,
        status: plan.executionMode || 'pending',
        totalTests: plan.totalTestCases,
      };
    }

    if (input.reportId) {
      const report = await this.runRepository.findReportById(input.reportId);
      if (!report) {
        throw new Error(`Run report with id ${input.reportId} not found`);
      }

      // Count results
      const totalTests = report.testResults.length;
      const passedTests = report.testResults.filter((r) => r.status === 'passed').length;
      const failedTests = report.testResults.filter((r) => r.status === 'failed').length;
      const skippedTests = report.testResults.filter((r) => r.status === 'skipped').length;

      return {
        id: report.id,
        type: 'report',
        specId: report.specId,
        environmentId: report.environmentId,
        status: report.status,
        totalTests,
        passedTests,
        failedTests,
        skippedTests,
        durationMs: report.durationMs,
        startedAt: report.startedAt,
        completedAt: report.completedAt,
      };
    }

    throw new Error('Either planId or reportId must be provided');
  }
}
