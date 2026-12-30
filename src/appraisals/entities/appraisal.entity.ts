import { AppraisalMethod, AppraisalStatus } from '../enums/appraisal.enum';

export class Appraisal {
  id: string;
  organizationId: string;
  collateralItemId: string;
  customerId: string;
  appraisedByUserId: string;
  reviewedByUserId?: string;
  status: AppraisalStatus;
  method: AppraisalMethod;
  appraisedValueAmount: string;
  appraisedValueCurrency: string;
  loanToValueBps?: number;
  suggestedPrincipalAmount?: string;
  suggestedPrincipalCurrency?: string;
  marketReference?: string;
  conditionReportId?: string;
  notes?: string;
  rejectionReason?: string;
  appraisedAt: Date;
  reviewedAt?: Date;
  expiresAt?: Date;
  version: number;
  previousAppraisalId?: string;
  createdAt: Date;
  updatedAt: Date;
}
