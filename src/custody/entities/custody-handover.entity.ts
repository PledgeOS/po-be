import { HandoverDirection, HandoverStatus } from '../enums/custody.enum';

export class CustodyHandover {
  id: string;
  organizationId: string;
  collateralItemId: string;
  custodyEventId?: string;
  direction: HandoverDirection;
  status: HandoverStatus;
  fromPartyType: 'CUSTOMER' | 'OPERATOR' | 'THIRD_PARTY';
  fromPartyId: string;
  toPartyType: 'CUSTOMER' | 'OPERATOR' | 'THIRD_PARTY';
  toPartyId: string;
  initiatedByUserId: string;
  acknowledgedByUserId?: string;
  initiatedAt: Date;
  acknowledgedAt?: Date;
  completedAt?: Date;
  expectedAt?: Date;
  location?: string;
  conditionReportId?: string;
  attachmentIds: string[];
  receiptReference?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}
