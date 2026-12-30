import { CustodyEventStatus, CustodyEventType } from '../enums/custody.enum';

export class CustodyEvent {
  id: string;
  organizationId: string;
  collateralItemId: string;
  loanId?: string;
  type: CustodyEventType;
  status: CustodyEventStatus;
  occurredAt: Date;
  location?: string;
  fromCustodianUserId?: string;
  toCustodianUserId?: string;
  performedByUserId: string;
  conditionReportId?: string;
  attachmentIds: string[];
  notes?: string;
  referenceId?: string;
  createdAt: Date;
  updatedAt: Date;
}
