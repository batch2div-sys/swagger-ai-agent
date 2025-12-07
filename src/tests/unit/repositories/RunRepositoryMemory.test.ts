/**
 * RunRepositoryMemory Tests
 */

import { RunRepositoryMemory } from '../../../infrastructure/repositories/memory/RunRepositoryMemory';
import type { RunPlan } from '../../../domain/models/RunPlan';
import type { RunReport } from '../../../domain/models/RunReport';

describe('RunRepositoryMemory', () => {
  let repo: RunRepositoryMemory;
  let testPlan: RunPlan;
  let testReport: RunReport;

  beforeEach(() => {
    repo = new RunRepositoryMemory();
    testPlan = {
      id: 'plan-1',
      specId: 'spec-1',
      environmentId: 'env-1',
      name: 'Test Plan',
      testCaseDefinitions: [],
      totalTestCases: 0,
      executionMode: 'sequential',
      continueOnFailure: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    testReport = {
      id: 'report-1',
      runPlanId: 'plan-1',
      specId: 'spec-1',
      environmentId: 'env-1',
      startedAt: new Date(),
      completedAt: new Date(),
      durationMs: 100,
      summary: {
        totalTests: 5,
        passedTests: 5,
        failedTests: 0,
        skippedTests: 0,
        erroredTests: 0,
        passRate: 100,
        failureRate: 0,
        averageResponseTime: 20,
        minResponseTime: 10,
        maxResponseTime: 30,
        totalRequests: 5,
        totalErrors: 0,
        totalAssertions: 10,
        failedAssertions: 0,
      },
      testResults: [],
      status: 'passed',
      errors: [],
    };
  });

  describe('Plan Operations', () => {
    describe('createPlan', () => {
      it('should create a run plan', async () => {
        const result = await repo.createPlan(testPlan);
        expect(result.id).toBe('plan-1');
        expect(result.name).toBe('Test Plan');
      });
    });

    describe('findPlanById', () => {
      it('should find a plan by id', async () => {
        await repo.createPlan(testPlan);
        const result = await repo.findPlanById('plan-1');
        expect(result).toEqual(testPlan);
      });

      it('should return null if not found', async () => {
        const result = await repo.findPlanById('nonexistent');
        expect(result).toBeNull();
      });
    });

    describe('findAllPlans', () => {
      it('should return all plans', async () => {
        await repo.createPlan(testPlan);
        await repo.createPlan({
          ...testPlan,
          id: 'plan-2',
        });
        const results = await repo.findAllPlans();
        expect(results.length).toBe(2);
      });
    });

    describe('updatePlan', () => {
      it('should update a plan', async () => {
        await repo.createPlan(testPlan);
        const updated = await repo.updatePlan('plan-1', {
          name: 'Updated Plan',
        });
        expect(updated.name).toBe('Updated Plan');
      });

      it('should throw if plan not found', async () => {
        await expect(repo.updatePlan('nonexistent', {})).rejects.toThrow();
      });
    });

    describe('deletePlan', () => {
      it('should delete a plan', async () => {
        await repo.createPlan(testPlan);
        await repo.deletePlan('plan-1');
        const result = await repo.findPlanById('plan-1');
        expect(result).toBeNull();
      });
    });
  });

  describe('Report Operations', () => {
    describe('createReport', () => {
      it('should create a run report', async () => {
        const result = await repo.createReport(testReport);
        expect(result.id).toBe('report-1');
        expect(result.status).toBe('passed');
      });
    });

    describe('findReportById', () => {
      it('should find a report by id', async () => {
        await repo.createReport(testReport);
        const result = await repo.findReportById('report-1');
        expect(result).toEqual(testReport);
      });

      it('should return null if not found', async () => {
        const result = await repo.findReportById('nonexistent');
        expect(result).toBeNull();
      });
    });

    describe('findAllReports', () => {
      it('should return all reports', async () => {
        await repo.createReport(testReport);
        await repo.createReport({
          ...testReport,
          id: 'report-2',
        });
        const results = await repo.findAllReports();
        expect(results.length).toBe(2);
      });
    });

    describe('findReportsByPlan', () => {
      it('should find reports by plan id', async () => {
        await repo.createReport(testReport);
        await repo.createReport({
          ...testReport,
          id: 'report-2',
          runPlanId: 'plan-2',
        });
        const results = await repo.findReportsByPlan('plan-1');
        expect(results.length).toBe(1);
        expect(results[0].id).toBe('report-1');
      });
    });

    describe('findReportsBySpec', () => {
      it('should find reports by spec id', async () => {
        await repo.createReport(testReport);
        await repo.createReport({
          ...testReport,
          id: 'report-2',
          specId: 'spec-2',
        });
        const results = await repo.findReportsBySpec('spec-1');
        expect(results.length).toBe(1);
        expect(results[0].id).toBe('report-1');
      });
    });

    describe('deleteReport', () => {
      it('should delete a report', async () => {
        await repo.createReport(testReport);
        await repo.deleteReport('report-1');
        const result = await repo.findReportById('report-1');
        expect(result).toBeNull();
      });
    });

    describe('getLatestReport', () => {
      it('should get the latest report for a plan', async () => {
        await repo.createReport(testReport);
        const now = new Date();
        const later = new Date(now.getTime() + 1000);
        await repo.createReport({
          ...testReport,
          id: 'report-2',
          completedAt: later,
        });
        const result = await repo.getLatestReport('plan-1');
        expect(result?.id).toBe('report-2');
      });

      it('should return null if no reports found', async () => {
        const result = await repo.getLatestReport('nonexistent');
        expect(result).toBeNull();
      });
    });
  });
});
