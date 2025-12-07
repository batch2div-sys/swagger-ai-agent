/**
 * RunRepository
 * Interface for persisting and retrieving RunPlan and RunReport objects.
 */

import type { RunPlan } from '../models/RunPlan';
import type { RunReport } from '../models/RunReport';

export interface RunRepository {
  /**
   * Create and store a new run plan
   */
  createPlan(plan: RunPlan): Promise<RunPlan>;

  /**
   * Retrieve a run plan by ID
   */
  findPlanById(planId: string): Promise<RunPlan | null>;

  /**
   * Retrieve all run plans
   */
  findAllPlans(): Promise<RunPlan[]>;

  /**
   * Retrieve run plans matching a filter
   */
  findPlansBy(filter: RunPlanFilter): Promise<RunPlan[]>;

  /**
   * Update a run plan
   */
  updatePlan(planId: string, updates: Partial<RunPlan>): Promise<RunPlan>;

  /**
   * Delete a run plan
   */
  deletePlan(planId: string): Promise<void>;

  /**
   * Store a run report (test execution results)
   */
  createReport(report: RunReport): Promise<RunReport>;

  /**
   * Retrieve a run report by ID
   */
  findReportById(reportId: string): Promise<RunReport | null>;

  /**
   * Retrieve all run reports
   */
  findAllReports(): Promise<RunReport[]>;

  /**
   * Retrieve run reports matching a filter
   */
  findReportsBy(filter: RunReportFilter): Promise<RunReport[]>;

  /**
   * Get reports for a specific run plan
   */
  findReportsByPlan(planId: string): Promise<RunReport[]>;

  /**
   * Get reports for a specific spec
   */
  findReportsBySpec(specId: string): Promise<RunReport[]>;

  /**
   * Update a run report
   */
  updateReport(reportId: string, updates: Partial<RunReport>): Promise<RunReport>;

  /**
   * Delete a run report
   */
  deleteReport(reportId: string): Promise<void>;

  /**
   * Get the latest report for a plan
   */
  getLatestReport(planId: string): Promise<RunReport | null>;
}

export interface RunPlanFilter {
  specId?: string;
  environmentId?: string;
  createdAfter?: Date;
  createdBefore?: Date;
  createdBy?: string;
  limit?: number;
  offset?: number;
}

export interface RunReportFilter {
  planId?: string;
  specId?: string;
  environmentId?: string;
  status?: 'passed' | 'failed' | 'partial' | 'errored';
  executedAfter?: Date;
  executedBefore?: Date;
  limit?: number;
  offset?: number;
}
