import { ConsentSource, ConsentStatus, ConsentType } from '../enums/consent.enum';

export class CustomerConsent {
  id: string;
  customerId: string;
  organizationId: string;
  type: ConsentType;
  status: ConsentStatus;
  version: string;
  source: ConsentSource;
  grantedAt: Date;
  withdrawnAt?: Date;
  expiresAt?: Date;
  ipAddress?: string;
  userAgent?: string;
  evidenceReference?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}
