import { AppraisalHistoryAction, AppraisalStatus } from '../enums/appraisal.enum';

export class AppraisalHistoryEntry {
  id: string;
  appraisalId: string;
  organizationId: string;
  action: AppraisalHistoryAction;
  fromStatus?: AppraisalStatus;
  toStatus?: AppraisalStatus;
  actorUserId: string;
  changedFields?: string[];
  previousValues?: Record<string, unknown>;
  newValues?: Record<string, unknown>;
  note?: string;
  occurredAt: Date;
  createdAt: Date;
}
