/**
 * RunRepositoryMemory
 * In-memory implementation of RunRepository interface.
 * Used for development and testing. Will be replaced with database implementation in Phase 12.
 */

import type { RunPlan } from '../../../domain/models/RunPlan';
import type { RunReport } from '../../../domain/models/RunReport';
import type { RunRepository, RunPlanFilter, RunReportFilter } from '../../../domain/repositories/RunRepository';

export class RunRepositoryMemory implements RunRepository {
  private runPlans = new Map<string, RunPlan>();
  private runReports = new Map<string, RunReport>();

  // PLAN OPERATIONS

  async createPlan(plan: RunPlan): Promise<RunPlan> {
    this.runPlans.set(plan.id, plan);
    return plan;
  }

  async findPlanById(planId: string): Promise<RunPlan | null> {
    return this.runPlans.get(planId) ?? null;
  }

  async findAllPlans(): Promise<RunPlan[]> {
    return Array.from(this.runPlans.values());
  }

  async findPlansBy(filter: RunPlanFilter): Promise<RunPlan[]> {
    let results = Array.from(this.runPlans.values());

    if (filter.specId) {
      results = results.filter(plan => plan.specId === filter.specId);
    }

    if (filter.environmentId) {
      results = results.filter(plan => plan.environmentId === filter.environmentId);
    }

    if (filter.createdAfter) {
      results = results.filter(plan => plan.createdAt >= filter.createdAfter!);
    }

    if (filter.createdBefore) {
      results = results.filter(plan => plan.createdAt <= filter.createdBefore!);
    }

    if (filter.createdBy) {
      results = results.filter(plan => plan.createdBy === filter.createdBy);
    }

    // Apply pagination
    const offset = filter.offset || 0;
    const limit = filter.limit || results.length;
    return results.slice(offset, offset + limit);
  }

  async updatePlan(planId: string, updates: Partial<RunPlan>): Promise<RunPlan> {
    const plan = this.runPlans.get(planId);
    if (!plan) {
      throw new Error(`Run plan with id ${planId} not found`);
    }

    const updated: RunPlan = {
      ...plan,
      ...updates,
      id: plan.id, // Never update ID
      createdAt: plan.createdAt, // Never update creation time
    };

    this.runPlans.set(planId, updated);
    return updated;
  }

  async deletePlan(planId: string): Promise<void> {
    this.runPlans.delete(planId);
  }

  // REPORT OPERATIONS

  async createReport(report: RunReport): Promise<RunReport> {
    this.runReports.set(report.id, report);
    return report;
  }

  async findReportById(reportId: string): Promise<RunReport | null> {
    return this.runReports.get(reportId) ?? null;
  }

  async findAllReports(): Promise<RunReport[]> {
    return Array.from(this.runReports.values());
  }

  async findReportsBy(filter: RunReportFilter): Promise<RunReport[]> {
    let results = Array.from(this.runReports.values());

    if (filter.planId) {
      results = results.filter(report => report.runPlanId === filter.planId);
    }

    if (filter.specId) {
      results = results.filter(report => report.specId === filter.specId);
    }

    if (filter.environmentId) {
      results = results.filter(report => report.environmentId === filter.environmentId);
    }

    if (filter.status) {
      results = results.filter(report => report.status === filter.status);
    }

    if (filter.executedAfter) {
      results = results.filter(report => report.startedAt >= filter.executedAfter!);
    }

    if (filter.executedBefore) {
      results = results.filter(report => report.completedAt <= filter.executedBefore!);
    }

    // Apply pagination
    const offset = filter.offset || 0;
    const limit = filter.limit || results.length;
    return results.slice(offset, offset + limit);
  }

  async findReportsByPlan(planId: string): Promise<RunReport[]> {
    return Array.from(this.runReports.values())
      .filter(report => report.runPlanId === planId);
  }

  async findReportsBySpec(specId: string): Promise<RunReport[]> {
    return Array.from(this.runReports.values())
      .filter(report => report.specId === specId);
  }

  async updateReport(reportId: string, updates: Partial<RunReport>): Promise<RunReport> {
    const report = this.runReports.get(reportId);
    if (!report) {
      throw new Error(`Run report with id ${reportId} not found`);
    }

    const updated: RunReport = {
      ...report,
      ...updates,
      id: report.id, // Never update ID
      startedAt: report.startedAt, // Never update start time
    };

    this.runReports.set(reportId, updated);
    return updated;
  }

  async deleteReport(reportId: string): Promise<void> {
    this.runReports.delete(reportId);
  }

  async getLatestReport(planId: string): Promise<RunReport | null> {
    const reportsForPlan = Array.from(this.runReports.values())
      .filter(report => report.runPlanId === planId);
    
    if (reportsForPlan.length === 0) {
      return null;
    }

    // Return report with latest completedAt date
    return reportsForPlan.reduce((latest, current) =>
      current.completedAt > latest.completedAt ? current : latest
    );
  }
}
