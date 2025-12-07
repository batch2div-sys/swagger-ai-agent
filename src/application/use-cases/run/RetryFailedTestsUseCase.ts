/**
 * RetryFailedTestsUseCase
 * Re-executes only the failed tests from a previous run.
 * Creates a new report with retry results while maintaining reference to original report.
 */

import type { RunRepository } from '../../../domain/repositories/RunRepository';
import type { RunReport, TestResult, RunSummary } from '../../../domain';

export interface RetryFailedTestsInput {
  reportId: string;
  maxRetries?: number;
}

export interface RetryFailedTestsOutput {
  newReportId: string;
  originalReportId: string;
  retriedTests: number;
  successfulRetries: number;
  stillFailedTests: number;
  overallStatus: 'passed' | 'failed' | 'completed-with-errors';
  durationMs: number;
  completedAt: Date;
}

export class RetryFailedTestsUseCase {
  constructor(private runRepository: RunRepository) {}

  async execute(input: RetryFailedTestsInput): Promise<RetryFailedTestsOutput> {
    // Retrieve original report
    const originalReport = await this.runRepository.findReportById(input.reportId);
    if (!originalReport) {
      throw new Error(`Report with id ${input.reportId} not found`);
    }

    // Extract failed tests
    const failedTests = originalReport.testResults.filter((r) => r.status === 'failed');
    if (failedTests.length === 0) {
      throw new Error('No failed tests found in the specified report to retry');
    }

    // Initialize retry execution
    const startedAt = new Date();
    const retryResults: TestResult[] = [];

    // Re-execute only the failed tests
    // In a real implementation, this would make HTTP requests again
    for (let i = 0; i < failedTests.length; i++) {
      const originalTest = failedTests[i];
      const now = new Date();
      const responseTime = Math.random() * 1000;

      // Simulate retry execution
      const retryResult: TestResult = {
        id: `result-retry-${input.reportId}-${i}`,
        testCaseId: originalTest.testCaseId,
        operationId: originalTest.operationId,
        startedAt: now,
        completedAt: new Date(now.getTime() + responseTime),
        durationMs: responseTime,
        request: originalTest.request,
        response: {
          statusCode: this.simulateRetryExecution() ? 200 : 500,
          statusText: this.simulateRetryExecution() ? 'OK' : 'Internal Server Error',
          headers: {},
          size: 1024,
          time: responseTime,
        },
        status: this.simulateRetryExecution() ? 'passed' : 'failed',
        assertions: [],
      };

      retryResults.push(retryResult);
    }

    // Calculate retry statistics
    const completedAt = new Date();
    const durationMs = completedAt.getTime() - startedAt.getTime();
    const retriedTests = retryResults.length;
    const successfulRetries = retryResults.filter((r) => r.status === 'passed').length;
    const stillFailedTests = retryResults.filter((r) => r.status === 'failed').length;

    // Combine original passing tests with retry results
    const allTestResults: TestResult[] = [
      ...originalReport.testResults.filter((r) => r.status === 'passed'),
      ...retryResults,
    ];

    const responseTimes = allTestResults.map((r) => r.response.time);
    const summary: RunSummary = {
      totalTests: allTestResults.length,
      passedTests: allTestResults.filter((r) => r.status === 'passed').length,
      failedTests: allTestResults.filter((r) => r.status === 'failed').length,
      skippedTests: allTestResults.filter((r) => r.status === 'skipped').length,
      erroredTests: 0,
      passRate: (allTestResults.filter((r) => r.status === 'passed').length / allTestResults.length) * 100,
      failureRate: (allTestResults.filter((r) => r.status === 'failed').length / allTestResults.length) * 100,
      averageResponseTime: responseTimes.length > 0 ? responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length : 0,
      minResponseTime: responseTimes.length > 0 ? Math.min(...responseTimes) : 0,
      maxResponseTime: responseTimes.length > 0 ? Math.max(...responseTimes) : 0,
      totalRequests: allTestResults.length,
      totalErrors: allTestResults.filter((r) => r.status === 'failed').length,
      totalAssertions: allTestResults.reduce((sum, r) => sum + r.assertions.length, 0),
      failedAssertions: allTestResults.reduce((sum, r) => sum + r.assertions.filter((a) => !a.passed).length, 0),
    };

    // Create new retry report
    const newReportId = this.generateReportId();
    const retryReport: RunReport = {
      id: newReportId,
      runPlanId: originalReport.runPlanId,
      specId: originalReport.specId,
      environmentId: originalReport.environmentId,
      startedAt,
      completedAt,
      durationMs,
      summary,
      testResults: allTestResults,
      status: summary.failedTests > 0 ? 'failed' : 'passed',
      executedBy: 'ai-agent-retry',
      environment: originalReport.environment,
    };

    // Persist the retry report
    await this.runRepository.createReport(retryReport);

    // Determine overall status
    let overallStatus: 'passed' | 'failed' | 'completed-with-errors' = 'passed';
    if (summary.failedTests > 0) {
      overallStatus = 'failed';
    }

    return {
      newReportId: retryReport.id,
      originalReportId: input.reportId,
      retriedTests,
      successfulRetries,
      stillFailedTests,
      overallStatus,
      durationMs,
      completedAt,
    };
  }

  private simulateRetryExecution(): boolean {
    // Simulate retry with 70% success (lower than initial 80% to account for transient vs persistent failures)
    return Math.random() < 0.7;
  }

  private generateReportId(): string {
    return `report-retry-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
